using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.SignalR;

namespace BTime.Api.Hubs;

[Authorize]
public class NotificationHub : Hub
{
    
}