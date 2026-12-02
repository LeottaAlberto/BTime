using System.Data;
using System.Data.Common;
using Microsoft.EntityFrameworkCore;

namespace BTime.Api.Data;

/// <summary>
/// Executes pending additive SQL scripts in Data/Scripts inside PostgreSQL transactions,
/// tracking applied files in __SchemaVersions so each script runs at most once.
/// </summary>
public static class DbMigrationRunner
{
    private const long MigrationAdvisoryLockId = 74839201;

    public static async Task ApplyMigrationsAsync(AppDbContext db, ILogger logger)
    {
        var scriptsDir = Path.Combine(AppContext.BaseDirectory, "Data", "Scripts");
        if (!Directory.Exists(scriptsDir))
        {
            logger.LogWarning("SQL scripts directory not found at {ScriptsDir}; skipping DB migrations.", scriptsDir);
            return;
        }

        var scriptFiles = Directory
            .GetFiles(scriptsDir, "*.sql")
            .OrderBy(Path.GetFileName, StringComparer.Ordinal)
            .ToList();

        if (scriptFiles.Count == 0)
            return;

        var conn = db.Database.GetDbConnection();
        var shouldClose = conn.State != ConnectionState.Open;
        if (shouldClose)
            await OpenWithRetryAsync(conn, logger);

        try
        {
            await ExecuteNonQueryAsync(conn, $"SELECT pg_advisory_lock({MigrationAdvisoryLockId});");

            try
            {
                await EnsureHistoryTableAsync(conn);
                var applied = await GetAppliedScriptsAsync(conn);

                var appliedNow = 0;
                foreach (var filePath in scriptFiles)
                {
                    var scriptName = Path.GetFileName(filePath);
                    if (applied.Contains(scriptName))
                        continue;

                    var sql = await File.ReadAllTextAsync(filePath);
                    await ApplySingleScriptAsync(conn, scriptName, sql, logger);
                    appliedNow++;
                }

                if (appliedNow > 0)
                    logger.LogInformation("Database migrations up to date ({Count} applied).", appliedNow);
            }
            finally
            {
                await ExecuteNonQueryAsync(conn, $"SELECT pg_advisory_unlock({MigrationAdvisoryLockId});");
            }
        }
        finally
        {
            if (shouldClose && conn.State == ConnectionState.Open)
                await conn.CloseAsync();
        }
    }

    private static async Task EnsureHistoryTableAsync(DbConnection conn)
    {
        const string sql = """
            CREATE TABLE IF NOT EXISTS "__SchemaVersions" (
                "ScriptName" VARCHAR(255) PRIMARY KEY,
                "AppliedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
            );
            """;

        await ExecuteNonQueryAsync(conn, sql);
    }

    private static async Task<HashSet<string>> GetAppliedScriptsAsync(DbConnection conn)
    {
        var applied = new HashSet<string>(StringComparer.Ordinal);
        await using var cmd = conn.CreateCommand();
        cmd.CommandText = """SELECT "ScriptName" FROM "__SchemaVersions";""";

        await using var reader = await cmd.ExecuteReaderAsync();
        while (await reader.ReadAsync())
        {
            applied.Add(reader.GetString(0));
        }

        return applied;
    }

    private static async Task ApplySingleScriptAsync(
        DbConnection conn,
        string scriptName,
        string sql,
        ILogger logger)
    {
        await using var tx = await conn.BeginTransactionAsync();
        try
        {
            if (!string.IsNullOrWhiteSpace(sql))
            {
                await using var scriptCmd = conn.CreateCommand();
                scriptCmd.Transaction = tx;
                scriptCmd.CommandText = sql;
                await scriptCmd.ExecuteNonQueryAsync();
            }

            await using var recordCmd = conn.CreateCommand();
            recordCmd.Transaction = tx;
            recordCmd.CommandText = """INSERT INTO "__SchemaVersions" ("ScriptName") VALUES (@name);""";

            var param = recordCmd.CreateParameter();
            param.ParameterName = "@name";
            param.Value = scriptName;
            recordCmd.Parameters.Add(param);

            await recordCmd.ExecuteNonQueryAsync();
            await tx.CommitAsync();

            logger.LogInformation("Applied DB migration script: {ScriptName}", scriptName);
        }
        catch (Exception ex)
        {
            await tx.RollbackAsync();
            logger.LogError(ex, "Failed applying DB migration script {ScriptName}; transaction rolled back.", scriptName);
            throw;
        }
    }

    private static async Task ExecuteNonQueryAsync(DbConnection conn, string sql)
    {
        await using var cmd = conn.CreateCommand();
        cmd.CommandText = sql;
        await cmd.ExecuteNonQueryAsync();
    }

    private static async Task OpenWithRetryAsync(DbConnection conn, ILogger logger)
    {
        const int maxAttempts = 5;
        for (var attempt = 1; attempt <= maxAttempts; attempt++)
        {
            try
            {
                await conn.OpenAsync();
                return;
            }
            catch (Exception ex) when (attempt < maxAttempts)
            {
                logger.LogWarning(
                    ex,
                    "Database not ready yet during migration startup (attempt {Attempt}/{Max}); retrying in 2s...",
                    attempt,
                    maxAttempts);
                await Task.Delay(TimeSpan.FromSeconds(2));
            }
        }
    }
}
