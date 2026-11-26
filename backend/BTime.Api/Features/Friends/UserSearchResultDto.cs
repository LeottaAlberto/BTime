using BTime.Api.Enums;

namespace BTime.Api.Features.Friends;

public class UserSearchResultDto
{
    public Guid UserId { get; set; }
    public string Username { set; get; } = string.Empty;
    public string? AvatarUrl { set; get; }
    public string RelationshipStatus { get; set; } = "None"; // "None", "PendingSent", "PendingReceived", "Friends"
}