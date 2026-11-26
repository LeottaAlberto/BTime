namespace BTime.Api.Features.Friends;
public class FriendDto
{
    public Guid FriendshipId { set; get; }
    public Guid UserId { set; get; }
    public string Username { set; get; } = string.Empty;
    public string? AvatarUrl { set; get; }
    public DateTime FriendsSince { set; get; }
}