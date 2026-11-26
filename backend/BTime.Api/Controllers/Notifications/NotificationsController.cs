using System.Security.Claims;
using BTime.Api.Data;
using BTime.Api.Features.Notifications;
using BTime.Api.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace BTime.Api.Controllers.Notifications;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class NotificationsController(AppDbContext _db) : ControllerBase
{
    private Guid? GetCurrentUserId()
    {
        var claim = User.FindFirstValue(ClaimTypes.NameIdentifier);
        return Guid.TryParse(claim, out var userId) ? userId : null;
    }

    [HttpGet]
    public async Task<IActionResult> GetNotifications()
    {
        var userId = GetCurrentUserId();

        if (userId is null)
            return Unauthorized(new { message = "Invalid token or user not authenticated." });

        var unReadCount = await _db.Notifications.CountAsync(n => n.ReceiverId == userId && !n.IsRead);

        var unReadItems = await _db.Notifications.AsNoTracking().Where(n => n.ReceiverId == userId)
            .OrderByDescending(n => n.CreatedAt)
            .Take(20)
            .Select(n => new NotificationDto
            {
                NotificationId = n.Id,
                AvatarUrl = n.Requester != null ? n.Requester.AvatarUrl : null,
                Message = n.Message,
                Type = n.Type,
                Date = n.CreatedAt,
                IsRead = n.IsRead,
                DestinationUrl = n.Url
            })
            .ToListAsync();

        return Ok(new NotificationsSummaryDto
        {
            Notifications = unReadItems,
            UnreadCount = unReadCount
        });
    }

    [HttpPut("{id:guid}/read")]
    public async Task<IActionResult> PutNotificationAsRead(Guid id)
    {
        var userId = GetCurrentUserId();

        if (userId is null)
            return Unauthorized(new { message = "Invalid token or user not authenticated." });

        var nf = await _db.Notifications.FirstOrDefaultAsync(n => n.Id == id);

        if (nf is null)
            return BadRequest("Invalid Notification");

        if (nf.ReceiverId != userId)
            return Forbid();

        nf.IsRead = true;
        nf.ReadAt = DateTime.UtcNow; 

        await _db.SaveChangesAsync();

        return Ok();
    }

    [HttpPut("read-all")]
    public async Task<IActionResult> PutAllNotificationsAsRead()
    {
        var userId = GetCurrentUserId();

        if (userId is null)
            return Unauthorized(new { message = "Invalid token or user not authenticated." });

        var nf = await _db.Notifications
            .Where(n => n.ReceiverId == userId && !n.IsRead)
            .ToListAsync();

        foreach (var n in nf)
        {
            n.IsRead = true;
            n.ReadAt = DateTime.UtcNow;
        }

        await _db.SaveChangesAsync();

        return Ok();
    }
}