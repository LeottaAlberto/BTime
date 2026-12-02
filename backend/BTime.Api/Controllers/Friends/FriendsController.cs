using System.Security.Claims;
using BTime.Api.Data;
using BTime.Api.Features.Friends;
using BTime.Api.Features.Notifications;
using BTime.Api.Hubs;
using BTime.Api.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;
using Microsoft.EntityFrameworkCore;

namespace BTime.Api.Controllers.Friends;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class FriendsController(AppDbContext _db, IHubContext<NotificationHub> hubContext) : ControllerBase
{

    private readonly int MAX_USER_SEARCH = 15;

    private Guid? GetCurrentUserId()
    {
        var claim = User.FindFirstValue(ClaimTypes.NameIdentifier);
        return Guid.TryParse(claim, out var userId) ? userId : null;
    }

    [HttpGet("search")]
    public async Task<IActionResult> Search(string username)
    {
        if (string.IsNullOrWhiteSpace(username))
            return Ok(new List<UserSearchResultDto>());

        var currId = GetCurrentUserId();

        if (currId is null)
            return Unauthorized(new { message = "Invalid token or user not authenticated." });

        var users = await _db.Users.Where(u => u.Id != currId && u.IsActive && u.Username.ToLower().Contains(username.ToLower())).Take(MAX_USER_SEARCH).ToListAsync();

        var DTOs = new List<UserSearchResultDto>();

        foreach(var u in users)
        {
            var fr = await _db.Friendships
                .AsNoTracking()
                .FirstOrDefaultAsync(f => (f.RequesterId == currId && f.ReceiverId == u.Id)
                                       || (f.ReceiverId == currId && f.RequesterId == u.Id));

            var status = "None";
            if (fr != null)
            {
                if (fr.Status == Enums.FriendshipStatus.Accepted)
                    status = "Friend";
                else if (fr.Status == Enums.FriendshipStatus.Pending)
                    status = (fr.RequesterId == currId) ? "PendingSent" : "PendingReceived";
            }

            DTOs.Add(new UserSearchResultDto()
            {
               UserId = u.Id,
               Username = u.Username,
               AvatarUrl = u.AvatarUrl,
               RelationshipStatus = status,
            });
        }

        return Ok(DTOs);
    }

    [ProducesResponseType(typeof(FriendRequestDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [HttpPost("request/{targetId:guid}")]
    public async Task<IActionResult> SendFriendRequest(Guid targetId)
    {
        var currId = GetCurrentUserId();

        if (currId is null)
            return Unauthorized(new { message = "Invalid token or user not authenticated." });

        if (currId == targetId)
            return BadRequest(new { message = "You cannot send a friend request to yourself." });

        var dest = await _db.Users.AsNoTracking().FirstOrDefaultAsync(u => u.Id == targetId);
        var mitt = await _db.Users.AsNoTracking().FirstOrDefaultAsync(u => u.Id == currId);

        if (mitt is null)
            return Unauthorized(new { message = "Authenticated user not found." });

        if (dest is null)
            return NotFound(new { message = "Target user not found." });

        if (!dest.IsActive)
            return BadRequest(new { message = "Target user is inactive." });

        var fr = await _db.Friendships
            .FirstOrDefaultAsync(f => (f.RequesterId == currId && f.ReceiverId == targetId)
                                   || (f.ReceiverId == currId && f.RequesterId == targetId));
        
        if (fr is not null)
        {
            if (fr.Status == Enums.FriendshipStatus.Accepted)
                return BadRequest(new { message = "You are already friends with this user." });

            if(fr.Status == Enums.FriendshipStatus.Pending)
            {
                if (fr.RequesterId == currId)
                    return BadRequest(new { message = "Friend request already sent." });
                else
                    return BadRequest(new { message = "This user has already sent you a friend request." });
            }

            fr.Status = Enums.FriendshipStatus.Pending;
            fr.UpdatedAt = DateTime.UtcNow;
            fr.RequesterId = currId.Value;
            fr.ReceiverId = targetId;
        }
        else
        {
            _db.Friendships.Add(new Friendship()
            {
                ReceiverId = targetId,
                RequesterId = (Guid)currId,
                Status = Enums.FriendshipStatus.Pending,
                CreatedAt = DateTime.UtcNow,
            });
        }

        var notif = new Notification()
        {
            ReceiverId = targetId,
            RequesterId = (Guid)currId,
            Type = Enums.NotificationType.FriendRequest,
            Message = $"{mitt.Username} sent you a friend request.",
            Url = "/dashboard/friends",
            CreatedAt = DateTime.UtcNow,
        };

        _db.Notifications.Add(notif);

        await _db.SaveChangesAsync();

        await hubContext.Clients.User(targetId.ToString()).SendAsync("ReceiveNotification", new NotificationDto
        {
            NotificationId = notif.Id,
            AvatarUrl = mitt.AvatarUrl,
            Message = notif.Message,
            Type = notif.Type,
            Date = notif.CreatedAt,
            IsRead = false,
            DestinationUrl = notif.Url
        });

        return Ok(new { message = "Friend request sent successfully." });
    }

    [ProducesResponseType(typeof(RespondFriendRequestReq), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [HttpPost("respond/{friendId:guid}")]
    public async Task<IActionResult> Respond(Guid friendId, [FromBody] RespondFriendRequestReq req)
    {
        var currId = GetCurrentUserId();

        if (currId is null)
            return Unauthorized(new { message = "Invalid token or user not authenticated." });

        var fr = await _db.Friendships.FirstOrDefaultAsync(f => f.Id == friendId);

        if (fr is null)
            return NotFound(new { message = "Friend request not found." });

        if (fr.ReceiverId != currId)
            return Forbid();

        if (fr.Status != Enums.FriendshipStatus.Pending)
            return BadRequest(new { message = "Friend request is no longer pending." });

        if (req.IsAccepted)
        {
            fr.Status = Enums.FriendshipStatus.Accepted;
            fr.UpdatedAt = DateTime.UtcNow;

            var mitt = await _db.Users.FirstOrDefaultAsync(u => u.Id == fr.ReceiverId);

            var notif = new Notification()
            {
                ReceiverId = fr.RequesterId,
                RequesterId = (Guid)currId,
                Type = Enums.NotificationType.FriendAccepted,
                Message = $"{mitt?.Username ?? "User"} accepted your friend request.",
                Url = "/dashboard/friends",
                CreatedAt = DateTime.UtcNow,
            };

            _db.Notifications.Add(notif);

            await _db.SaveChangesAsync();

            await hubContext.Clients.User(fr.RequesterId.ToString()).SendAsync("ReceiveNotification", new NotificationDto
            {
                NotificationId = notif.Id,
                AvatarUrl = mitt?.AvatarUrl,
                Message = notif.Message,
                Type = notif.Type,
                Date = notif.CreatedAt,
                IsRead = false,
                DestinationUrl = notif.Url
            });
        }
        else
        {
            fr.Status = Enums.FriendshipStatus.Rejected;
            fr.UpdatedAt = DateTime.UtcNow;
            await _db.SaveChangesAsync();
        }


        return Ok(new { message = req.IsAccepted ? "Friend request accepted." : "Friend request rejected." });
    }

    [HttpGet("requests/pending")]
    public async Task<IActionResult> GetRequestPending()
    {
        var userId = GetCurrentUserId();

        if (userId is null)
            return Unauthorized(new { message = "Invalid token or user not authenticated." });

        var dtos = await _db.Friendships.AsNoTracking()
            .Where(f => f.ReceiverId == userId && f.Status == Enums.FriendshipStatus.Pending)
            .OrderByDescending(f => f.CreatedAt)
            .Select(f => new FriendRequestDto
            {
                FriendshipId = f.Id,
                ReqAvatarUrl = f.Requester.AvatarUrl,
                ReqUsername = f.Requester.Username,
                ReqId = f.RequesterId,
                SentAt = f.CreatedAt
            })
            .ToListAsync();

        return Ok(dtos);
    }

    [HttpGet]
    public async Task<IActionResult> GetFriends()
    {

        var userId = GetCurrentUserId();

        if (userId is null)
            return Unauthorized(new { message = "Invalid token or user not authenticated." });

        var dtos = await _db.Friendships.AsNoTracking()
            .Where(f => f.Status == Enums.FriendshipStatus.Accepted && (f.RequesterId == userId || f.ReceiverId == userId))
            .OrderByDescending(f => f.CreatedAt)
            .Select(f => new FriendDto
            {
                FriendshipId = f.Id,
                UserId = (f.RequesterId == userId) ? f.ReceiverId : f.RequesterId,
                Username = (f.RequesterId == userId) ? f.Receiver.Username : f.Requester.Username,
                AvatarUrl = (f.RequesterId == userId) ? f.Receiver.AvatarUrl : f.Requester.AvatarUrl,
                FriendsSince = f.UpdatedAt ?? f.CreatedAt
            })
            .ToListAsync();

        return Ok(dtos);
    }
}