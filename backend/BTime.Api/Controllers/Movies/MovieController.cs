    using System.Security.Claims;
using BTime.Api.Data;
using BTime.Api.Enums;
using BTime.Api.Features.Dashboard.Movies;
using BTime.Api.Features.Notifications;
using BTime.Api.Features.Services;
using BTime.Api.Hubs;
using BTime.Api.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;
using Microsoft.EntityFrameworkCore;

namespace BTime.Api.Controllers.Dashboard
{
    [ApiController]
    [Route("api/dashboard/movies")]
    [Authorize]
    public class MovieController(AppDbContext db, WatchPartyService partyService, IHubContext<NotificationHub> hubContext) : ControllerBase
    {
        private readonly AppDbContext _db = db;
        private readonly WatchPartyService _partyService = partyService;
        private readonly IHubContext<NotificationHub> _hubContext = hubContext;

        [HttpGet("hero-banner")]
        public async Task<ActionResult<HeroBannerRes>> GetHeroBanner()
        {
            var r = await _db.MoviesMs
                .AsNoTracking()
                .Include(m => m.RImagesM)
                .Include(m => m.TagsDs)
                    .ThenInclude(td => td.RTagM)
                .Where(m => !m.IsDeleted)
                .OrderByDescending(m => m.CreatedAt)
                .FirstOrDefaultAsync();

            if (r == null)
            {
                return Ok(new HeroBannerRes
                {
                    HeroTitle = string.Empty,
                    Description = string.Empty,
                    Icon = "/hero-banner-fallback.jpg",
                    Tags = []
                });
            }

            var banner = new HeroBannerRes
            {
                HeroTitle = r.Title,
                Icon = !string.IsNullOrEmpty(r.RImagesM?.Path) ? FormatUrl(r.RImagesM.Path) : "/hero-banner-fallback.jpg",
                Description = r.Description ?? string.Empty,
                Tags = [.. r.TagsDs
                    .Where(td => td.RTagM != null)
                    .Select(td => td.RTagM.Name)]
            };

            return Ok(banner);
        }

        [HttpGet("watching-movies")]
        [HttpGet("continue-watching")]
        public async Task<ActionResult<List<WatchingMoviesRes>>> GetWatchingMovies()
        {
            var userIdClaim = User.FindFirstValue(ClaimTypes.NameIdentifier);
            Guid.TryParse(userIdClaim, out var userId);

            // 1. Recupero film in sospeso (MoviesD)
            var watchingMovies = await _db.MoviesDs
                .AsNoTracking()
                .Include(md => md.RMoviesM)
                    .ThenInclude(m => m.RImagesM)
                .Where(md => (userId == Guid.Empty || md.RUserId == userId) && !md.RMoviesM.IsDeleted)
                .OrderByDescending(md => md.LastWatchedAt)
                .ToListAsync();

            // 2. Recupero episodi in sospeso (EpisodesD)
            var watchingEpisodes = await _db.EpisodesDs
                .AsNoTracking()
                .Include(ed => ed.REpisodeM)
                    .ThenInclude(e => e.RImagesM)
                .Include(ed => ed.REpisodeM)
                    .ThenInclude(e => e.RSeasonM)
                        .ThenInclude(s => s.RSeriesM)
                            .ThenInclude(ser => ser.RImagesM)
                .Where(ed => (userId == Guid.Empty || ed.RUserId == userId) && !ed.REpisodeM.IsDeleted)
                .OrderByDescending(ed => ed.LastWatchedAt)
                .ToListAsync();

            var list = new List<WatchingMoviesRes>();

            // Mappatura film
            foreach (var item in watchingMovies)
            {
                var stopped = (int)(item.StoppedAtSeconds ?? 0);
                var rawDuration = item.RMoviesM.Duration ?? 0;
                var totMin = rawDuration > 300 ? rawDuration / 60 : rawDuration;
                var stoppedMin = stopped / 60;
                var minuteLeft = Math.Max(0, totMin - stoppedMin);
                var progress = totMin > 0 ? (int)Math.Clamp(Math.Round((double)stoppedMin / totMin * 100), 0, 100) : 0;

                // Non mostrare nel Continue Watching se il film è già stato completato
                if (progress >= 90) continue;

                list.Add(new WatchingMoviesRes
                {
                    Id = item.RMoviesM.Id,
                    Title = item.RMoviesM.Title,
                    Icon = FormatUrl(item.RMoviesM.RImagesM?.Path),
                    TotMinute = totMin,
                    MinuteLeft = minuteLeft,
                    Progress = progress,
                    StoppedAtSeconds = stopped,
                    LastWatchedAt = item.LastWatchedAt,
                    MediaType = "movie"
                });
            }

            // Mappatura serie ed episodi
            foreach (var item in watchingEpisodes)
            {
                var stopped = item.StoppedAtSeconds ?? 0;
                var rawDuration = item.REpisodeM.Duration ?? 0;
                var totMin = rawDuration > 300 ? rawDuration / 60 : rawDuration;
                var stoppedMin = stopped / 60;
                var minuteLeft = Math.Max(0, totMin - stoppedMin);
                var progress = totMin > 0 ? (int)Math.Clamp(Math.Round((double)stoppedMin / totMin * 100), 0, 100) : 0;

                // Non mostrare nel Continue Watching se l'episodio è già stato completato
                if (progress >= 90) continue;

                var icon = FormatUrl(item.REpisodeM.RImagesM?.Path
                           ?? item.REpisodeM.RSeasonM?.RSeriesM?.RImagesM?.Path);

                var seriesTitle = item.REpisodeM.RSeasonM?.RSeriesM?.Title ?? item.REpisodeM.Title;

                list.Add(new WatchingMoviesRes
                {
                    Id = item.REpisodeM.Id,
                    Title = seriesTitle,
                    Icon = icon,
                    TotMinute = totMin,
                    MinuteLeft = minuteLeft,
                    Progress = progress,
                    StoppedAtSeconds = stopped,
                    LastWatchedAt = item.LastWatchedAt,
                    Season = item.REpisodeM.RSeasonM?.SeasonNumber,
                    Episode = item.REpisodeM.EpisodeNumber,
                    EpName = item.REpisodeM.Title,
                    MediaType = "episode"
                });
            }

            var result = list
                .OrderByDescending(x => x.LastWatchedAt ?? DateTime.MinValue)
                .ToList();

            if (result.Count == 0)
                result = null;

            return Ok(result);
        }

        [HttpGet("films")]
        [HttpGet("movies")]
        public async Task<ActionResult<List<MovieCardRes>>> GetFilms()
        {
            var movies = await _db.MoviesMs
                .AsNoTracking()
                .Include(m => m.RImagesM)
                .Include(m => m.TagsDs)
                    .ThenInclude(td => td.RTagM)
                .Where(m => !m.IsDeleted)
                .OrderByDescending(m => m.CreatedAt)
                .ToListAsync();

            var userIdClaim = User.FindFirstValue(ClaimTypes.NameIdentifier);
            Guid.TryParse(userIdClaim, out var userId);

            var movieIds = movies.Select(m => m.Id).ToList();
            var watchedMap = new Dictionary<Guid, int>();

            if (userId != Guid.Empty && movieIds.Count > 0)
            {
                var watchedList = await _db.MoviesDs
                    .AsNoTracking()
                    .Where(md => md.RUserId == userId && movieIds.Contains(md.RMoviesMid))
                    .Select(md => new { md.RMoviesMid, Stopped = (int)(md.StoppedAtSeconds ?? 0), md.LastWatchedAt })
                    .ToListAsync();

                watchedMap = watchedList
                    .GroupBy(x => x.RMoviesMid)
                    .ToDictionary(
                        g => g.Key,
                        g => g.OrderByDescending(x => x.LastWatchedAt ?? DateTime.MinValue).First().Stopped
                    );
            }

            var list = movies.Select(m =>
            {
                var stoppedSec = watchedMap.TryGetValue(m.Id, out var sec) ? sec : 0;
                var durSec = (m.Duration ?? 0) > 300 ? (m.Duration ?? 0) : (m.Duration ?? 0) * 60;
                var progress = durSec > 0
                    ? (int)Math.Clamp(Math.Round((double)stoppedSec / durSec * 100), 0, 100)
                    : 0;
                var isCompleted = progress >= 90 || (durSec == 0 && stoppedSec >= 60);

                return new MovieCardRes
                {
                    Id = m.Id,
                    Title = m.Title,
                    Icon = FormatUrl(m.RImagesM?.Path),
                    Description = m.Description,
                    Duration = m.Duration,
                    ReleaseYear = m.CreatedAt.Year,
                    ViewCount = m.ViewCount,
                    StoppedAtSeconds = stoppedSec,
                    Progress = isCompleted && progress == 0 ? 100 : progress,
                    IsCompleted = isCompleted,
                    Tags = m.TagsDs
                        .Where(td => td.RTagM != null)
                        .Select(td => td.RTagM.Name)
                        .ToList()
                };
            }).ToList();

            if (list.Count == 0)
                list = null;

            return Ok(list);
        }

        [HttpGet("series")]
        [HttpGet("tv-series")]
        public async Task<ActionResult<List<SeriesCardRes>>> GetSeries()
        {
            var seriesList = await _db.SeriesMs
                .AsNoTracking()
                .Include(s => s.RImagesM)
                .Include(s => s.SeasonsMs)
                .Include(s => s.TagsDs)
                    .ThenInclude(td => td.RTagM)
                .Where(s => !s.IsDeleted)
                .OrderByDescending(s => s.CreatedAt)
                .ToListAsync();

            var list = seriesList.Select(s => new SeriesCardRes
            {
                Id = s.Id,
                Title = s.Title,
                Icon = FormatUrl(s.RImagesM?.Path),
                Description = s.Description,
                SeasonsCount = s.SeasonsMs.Count,
                ReleaseYear = s.ReleaseYear,
                Rating = s.Rating,
                Tags = s.TagsDs
                    .Where(td => td.RTagM != null)
                    .Select(td => td.RTagM.Name)
                    .ToList()
            }).ToList();

            if (list.Count == 0)
                list = null;

            return Ok(list);
        }

        [HttpGet("series/{id}")]
        public async Task<ActionResult<SeriesDetailRes>> GetSeriesDetail(Guid id)
        {
            try
            {
                var s = await _db.SeriesMs
                    .AsNoTracking()
                    .Include(s => s.RImagesM)
                    .Include(s => s.TagsDs)
                        .ThenInclude(td => td.RTagM)
                    .Include(s => s.SeasonsMs)
                        .ThenInclude(sea => sea.EpisodesMs)
                            .ThenInclude(ep => ep.RImagesM)
                    .Where(s => s.Id == id && !s.IsDeleted)
                    .FirstOrDefaultAsync();

                if (s == null)
                    return NotFound(new { message = "Serie non trovata." });

                var userIdClaim = User.FindFirstValue(ClaimTypes.NameIdentifier);
                Guid.TryParse(userIdClaim, out var userId);

                // Mappa della progressione di visione degli episodi per l'utente loggato
                var allEpIds = (s.SeasonsMs ?? [])
                    .SelectMany(sea => sea.EpisodesMs ?? [])
                    .Where(e => !e.IsDeleted)
                    .Select(e => e.Id)
                    .ToList();

                var watchedMap = new Dictionary<Guid, int>();
                if (userId != Guid.Empty && allEpIds.Count > 0)
                {
                    var watchedList = await _db.EpisodesDs
                        .AsNoTracking()
                        .Where(ed => ed.RUserId == userId && allEpIds.Contains(ed.REpisodeMid))
                        .Select(ed => new { ed.REpisodeMid, Stopped = ed.StoppedAtSeconds ?? 0, ed.LastWatchedAt })
                        .ToListAsync();

                    // Raggruppa per REpisodeMid per evitare eccezioni di duplicazione chiavi
                    watchedMap = watchedList
                        .GroupBy(x => x.REpisodeMid)
                        .ToDictionary(
                            g => g.Key,
                            g => g.OrderByDescending(x => x.LastWatchedAt ?? DateTime.MinValue).First().Stopped
                        );
                }

                var res = new SeriesDetailRes
                {
                    Id = s.Id,
                    Title = s.Title,
                    Icon = FormatUrl(s.RImagesM?.Path),
                    Description = s.Description,
                    SeasonsCount = s.SeasonsMs?.Count ?? 0,
                    ReleaseYear = s.ReleaseYear,
                    Rating = s.Rating,
                    Tags = (s.TagsDs ?? [])
                        .Where(td => td.RTagM != null)
                        .Select(td => td.RTagM.Name)
                        .ToList(),
                    Seasons = (s.SeasonsMs ?? [])
                        .OrderBy(sea => sea.SeasonNumber)
                        .Select(sea =>
                        {
                            var epList = (sea.EpisodesMs ?? [])
                                .Where(e => !e.IsDeleted)
                                .OrderBy(e => e.EpisodeNumber)
                                .ToList();

                            return new SeasonDetailRes
                            {
                                Id = sea.Id,
                                SeasonNumber = sea.SeasonNumber,
                                Title = sea.Title,
                                EpisodesCount = epList.Count,
                                Episodes = epList.Select(e =>
                                {
                                    var stoppedSec = watchedMap.TryGetValue(e.Id, out var sec) ? sec : 0;
                                    var durSec = (e.Duration ?? 0) > 300 ? (e.Duration ?? 0) : (e.Duration ?? 0) * 60;
                                    var progress = durSec > 0 ? (int)Math.Clamp(Math.Round((double)stoppedSec / durSec * 100), 0, 100) : 0;
                                    var isCompleted = progress >= 90 || (durSec == 0 && stoppedSec >= 60);

                                    return new EpisodeDetailRes
                                    {
                                        Id = e.Id,
                                        EpisodeNumber = e.EpisodeNumber,
                                        Title = e.Title,
                                        Description = e.Description,
                                        Duration = e.Duration,
                                        Path = FormatUrl(e.Path),
                                        Icon = FormatUrl(e.RImagesM?.Path),
                                        StoppedAtSeconds = stoppedSec,
                                        Progress = isCompleted && progress == 0 ? 100 : progress,
                                        IsCompleted = isCompleted,
                                        SeriesId = s.Id
                                    };
                                }).ToList()
                            };
                        }).ToList()
                };

                // Collega ogni episodio al successivo in ordine di stagione ed episodio
                var allOrderedEpisodes = res.Seasons.SelectMany(sea => sea.Episodes).ToList();
                for (int i = 0; i < allOrderedEpisodes.Count - 1; i++)
                {
                    allOrderedEpisodes[i].NextEpisodeId = allOrderedEpisodes[i + 1].Id;
                    allOrderedEpisodes[i].NextEpisodeTitle = allOrderedEpisodes[i + 1].Title;
                }

                return Ok(res);
            }
            catch (Exception ex)
            {
                return StatusCode(StatusCodes.Status500InternalServerError, new
                {
                    message = "Errore durante il recupero dei dettagli della serie.",
                    detail = ex.Message
                });
            }
        }

        [HttpGet("episodes/{id}")]
        public async Task<ActionResult<EpisodeDetailRes>> GetEpisodeById(Guid id)
        {
            var ep = await _db.EpisodesMs
                .AsNoTracking()
                .Include(e => e.RImagesM)
                .Include(e => e.RSeasonM)
                .Where(e => e.Id == id && !e.IsDeleted)
                .FirstOrDefaultAsync();

            if (ep == null)
                return NotFound(new { message = "Episodio non trovato." });

            var userIdClaim = User.FindFirstValue(ClaimTypes.NameIdentifier);
            Guid.TryParse(userIdClaim, out var userId);

            var stoppedSec = 0;
            if (userId != Guid.Empty)
            {
                var record = await _db.EpisodesDs
                    .AsNoTracking()
                    .OrderByDescending(ed => ed.LastWatchedAt)
                    .FirstOrDefaultAsync(ed => ed.RUserId == userId && ed.REpisodeMid == id);
                if (record != null)
                    stoppedSec = record.StoppedAtSeconds ?? 0;
            }

            // Cerca l'episodio successivo nella stessa stagione o nella stagione successiva della stessa serie
            var nextEp = await _db.EpisodesMs
                .AsNoTracking()
                .Where(e => e.RSeasonMid == ep.RSeasonMid && e.EpisodeNumber > ep.EpisodeNumber && !e.IsDeleted)
                .OrderBy(e => e.EpisodeNumber)
                .Select(e => new { e.Id, e.Title })
                .FirstOrDefaultAsync();

            if (nextEp == null && ep.RSeasonM != null)
            {
                nextEp = await _db.EpisodesMs
                    .AsNoTracking()
                    .Where(e => e.RSeasonM.RSeriesMid == ep.RSeasonM.RSeriesMid
                             && e.RSeasonM.SeasonNumber > ep.RSeasonM.SeasonNumber
                             && !e.IsDeleted)
                    .OrderBy(e => e.RSeasonM.SeasonNumber)
                    .ThenBy(e => e.EpisodeNumber)
                    .Select(e => new { e.Id, e.Title })
                    .FirstOrDefaultAsync();
            }

            var durSec = (ep.Duration ?? 0) > 300 ? (ep.Duration ?? 0) : (ep.Duration ?? 0) * 60;
            var progress = durSec > 0 ? (int)Math.Clamp(Math.Round((double)stoppedSec / durSec * 100), 0, 100) : 0;
            var isCompleted = progress >= 90 || (durSec == 0 && stoppedSec >= 60);

            var res = new EpisodeDetailRes
            {
                Id = ep.Id,
                EpisodeNumber = ep.EpisodeNumber,
                Title = ep.Title,
                Description = ep.Description,
                Duration = ep.Duration,
                Path = FormatUrl(ep.Path),
                Icon = FormatUrl(ep.RImagesM?.Path),
                StoppedAtSeconds = stoppedSec,
                Progress = isCompleted && progress == 0 ? 100 : progress,
                IsCompleted = isCompleted,
                NextEpisodeId = nextEp?.Id,
                NextEpisodeTitle = nextEp?.Title,
                SeriesId = ep.RSeasonM?.RSeriesMid
            };

            return Ok(res);
        }

        [HttpGet("films/{id}")]
        [HttpGet("movies/{id}")]
        public async Task<ActionResult<EpisodeDetailRes>> GetFilmById(Guid id)
        {
            var film = await _db.MoviesMs
                .AsNoTracking()
                .Include(m => m.RImagesM)
                .Where(m => m.Id == id && !m.IsDeleted)
                .FirstOrDefaultAsync();

            if (film == null)
                return NotFound(new { message = "Film non trovato." });

            var userIdClaim = User.FindFirstValue(ClaimTypes.NameIdentifier);
            Guid.TryParse(userIdClaim, out var userId);

            var stoppedSec = 0;
            if (userId != Guid.Empty)
            {
                var record = await _db.MoviesDs
                    .AsNoTracking()
                    .OrderByDescending(md => md.LastWatchedAt)
                    .FirstOrDefaultAsync(md => md.RUserId == userId && md.RMoviesMid == id);
                if (record != null)
                    stoppedSec = record.StoppedAtSeconds ?? 0;
            }

            var durSec = (film.Duration ?? 0) > 300 ? (film.Duration ?? 0) : (film.Duration ?? 0) * 60;
            var progress = durSec > 0 ? (int)Math.Clamp(Math.Round((double)stoppedSec / durSec * 100), 0, 100) : 0;
            var isCompleted = progress >= 90 || (durSec == 0 && stoppedSec >= 60);

            var res = new EpisodeDetailRes
            {
                Id = film.Id,
                EpisodeNumber = 0,
                Title = film.Title,
                Description = film.Description,
                Duration = film.Duration,
                Path = FormatUrl(film.Path),
                Icon = FormatUrl(film.RImagesM?.Path),
                StoppedAtSeconds = stoppedSec,
                Progress = isCompleted && progress == 0 ? 100 : progress,
                IsCompleted = isCompleted
            };

            return Ok(res);
        }

        [HttpPost("save-progress")]
        public async Task<ActionResult> SaveProgress([FromBody] SaveProgressReq req)
        {
            // Identificazione dell'utente loggato dal JWT
            var u = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (!Guid.TryParse(u, out var userId))
                return Unauthorized();

            // Protezione contro durata non valida o file non ancora pronto
            if (req.Duration <= 0)
                return Ok(new { message = "Durata non valida, progresso ignorato." });

            // Controllo Soglia Minima
            // Se l'utente ha solo aperto il video per sbaglio, non intasiamo la lista
            if (req.ProgressSecond < 15)
                return Ok(new { message = "Sotto la soglia minima di 15 secondi." });

            // Calcolo percentuale con cast a double (evita troncamento da divisione intera C#)
            var percent = (double)req.ProgressSecond / req.Duration * 100.0;

            // Se l'utente ha guardato oltre il 90% (o titoli di coda), consideriamo il contenuto completato
            var isCompleted = percent >= 90.0 || req.ProgressSecond >= (req.Duration - 30);

            // Gestione FILM (Tabella MoviesDs)
            if (req.Type == MediaType.Movie)
            {
                var record = await _db.MoviesDs
                    .FirstOrDefaultAsync(m => m.RUserId == userId && m.RMoviesMid == req.Id);

                if (isCompleted)
                {
                    var finalSec = (short)Math.Min(short.MaxValue, Math.Max(req.ProgressSecond, req.Duration));
                    if (record != null)
                    {
                        record.StoppedAtSeconds = finalSec;
                        record.LastWatchedAt = DateTime.UtcNow;
                    }
                    else
                    {
                        _db.MoviesDs.Add(new MoviesD
                        {
                            RUserId = userId,
                            RMoviesMid = req.Id,
                            StoppedAtSeconds = finalSec,
                            LastWatchedAt = DateTime.UtcNow
                        });
                    }
                }
                else
                {
                    // Aggiorna record esistente o ne crea uno nuovo (Upsert)
                    if (record != null)
                    {
                        record.StoppedAtSeconds = (short)req.ProgressSecond;
                        record.LastWatchedAt = DateTime.UtcNow;
                    }
                    else
                    {
                        _db.MoviesDs.Add(new MoviesD
                        {
                            RUserId = userId,
                            RMoviesMid = req.Id,
                            StoppedAtSeconds = (short)req.ProgressSecond,
                            LastWatchedAt = DateTime.UtcNow
                        });
                    }
                }
            }
            
            // Gestione EPISODI SERIE TV (Tabella EpisodesDs)
            else if (req.Type == MediaType.Episode)
            {
                var records = await _db.EpisodesDs
                    .Where(m => m.RUserId == userId && m.REpisodeMid == req.Id)
                    .OrderByDescending(m => m.LastWatchedAt)
                    .ToListAsync();

                var record = records.FirstOrDefault();

                // Pulisce eventuali duplicati storici per lo stesso utente ed episodio
                if (records.Count > 1)
                {
                    _db.EpisodesDs.RemoveRange(records.Skip(1));
                }

                if (isCompleted)
                {
                    var finalSec = Math.Max(req.ProgressSecond, req.Duration);
                    if (record != null)
                    {
                        record.StoppedAtSeconds = finalSec;
                        record.LastWatchedAt = DateTime.UtcNow;
                    }
                    else
                    {
                        _db.EpisodesDs.Add(new EpisodesD
                        {
                            RUserId = userId,
                            REpisodeMid = req.Id,
                            StoppedAtSeconds = finalSec,
                            LastWatchedAt = DateTime.UtcNow
                        });
                    }
                }
                else
                {
                    // Aggiorna record esistente o ne crea uno nuovo (Upsert)
                    if (record != null)
                    {
                        record.StoppedAtSeconds = req.ProgressSecond;
                        record.LastWatchedAt = DateTime.UtcNow;
                    }
                    else
                    {
                        _db.EpisodesDs.Add(new EpisodesD
                        {
                            RUserId = userId,
                            REpisodeMid = req.Id,
                            StoppedAtSeconds = req.ProgressSecond,
                            LastWatchedAt = DateTime.UtcNow
                        });
                    }
                }
            }
            else
                return BadRequest(new { message = "Tipo media non supportato." });

            // Salvataggio atomico delle modifiche nel Database
            await _db.SaveChangesAsync();

            return Ok(new { message = isCompleted ? "Contenuto completato." : "Progresso salvato." });
        }

        [HttpPost("watch-party/{roomCode}/invite/{friendUserId:guid}")]
        public async Task<IActionResult> InviteFriendToWatchParty(string roomCode, Guid friendUserId)
        {
            var normCode = roomCode.Trim().ToUpperInvariant();
            var currId = GetCurrentUserId();

            if (currId is null)
                return Unauthorized(new { message = "Invalid token or user not authenticated." });

            var room = _partyService.GetRoom(normCode);

            if (room is null)
                return NotFound(new { message = "Watch party room not found or has ended." });

            // Only host and participants with control permissions can invite friends
            var sender = room.Participants.FirstOrDefault(p => p.UserId == currId.ToString());
            
            // Check if the sender is either the host or has control permissions
            if (sender is null || (!sender.IsHost && !sender.CanControl))
                return Forbid();

            var isFriend = await _db.Friendships
                .AnyAsync(f => f.Status == FriendshipStatus.Accepted &&
                  ((f.RequesterId == currId && f.ReceiverId == friendUserId) ||
                   (f.ReceiverId == currId && f.RequesterId == friendUserId)));

            if (!isFriend)
                return BadRequest(new { message = "You can only invite confirmed friends." });

            var notif = new Notification
            {
                ReceiverId = friendUserId,
                RequesterId = currId,
                Type = NotificationType.WatchPartyInvite,
                Message = $"{User.FindFirstValue(ClaimTypes.Name) ?? "A friend"} invited you to join a Party.",
                Url = $"/dashboard/movies/watch/{room.MediaId}?room={room.RoomCode}",
                CreatedAt = DateTime.UtcNow
            };

            _db.Add(notif);

            await _db.SaveChangesAsync();

            await _hubContext.Clients.User(friendUserId.ToString()).SendAsync("ReceiveNotification", new NotificationDto
            {
                NotificationId = notif.Id,
                AvatarUrl = User.FindFirstValue("AvatarUrl"),
                Message = notif.Message,
                Type = notif.Type,
                Date = notif.CreatedAt,
                IsRead = false,
                DestinationUrl = notif.Url
            });

            return Ok();
        }

        [HttpGet("watch-party/{roomCode}/status")]
        public IActionResult GetWatchPartyStatus(string roomCode)
        {
            var room = _partyService.GetRoom(roomCode);
            if (room == null)
                return Ok(new { isActive = false, message = "Watch party has ended or does not exist." });
            
            return Ok(new
            {
                isActive = true,
                mediaId = room.MediaId,
                mediaType = room.MediaType,
                roomCode = room.RoomCode
            });
        }

        private string FormatUrl(string? path)
        {
            if (string.IsNullOrWhiteSpace(path)) return string.Empty;
            if (path.StartsWith("http://", StringComparison.OrdinalIgnoreCase) || path.StartsWith("https://", StringComparison.OrdinalIgnoreCase))
                return path;
            return $"{Request.Scheme}://{Request.Host}{path}";
        }

        private Guid? GetCurrentUserId()
        {
            var claim = User.FindFirstValue(ClaimTypes.NameIdentifier);
            return Guid.TryParse(claim, out var userId) ? userId : null;
        }
    }
}
