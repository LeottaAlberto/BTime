import { inject, Injectable, signal, WritableSignal } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import * as signalR from "@microsoft/signalr";
import { AuthService } from "../../auth/auth.service";
import { AlertService } from "../alertMessage/alert.service";
import { NotificationItem, NotificationsSummary } from "../../interfaces/notifications/notification.interface";
import { Observable, Subject, tap } from "rxjs";
import { environment } from "../../../../environments/environment";

@Injectable({ providedIn: "root" })
export class NotificationService {
  private http = inject(HttpClient);
  private auth = inject(AuthService);
  private alertS = inject(AlertService);

  private hubConnection?: signalR.HubConnection;
  private baseUrl = `${environment.apiUrl}/notifications`;
  private notificationReceivedSubject = new Subject<NotificationItem>();

  public notificationReceived$ = this.notificationReceivedSubject.asObservable();
  public notifications: WritableSignal<NotificationItem[]> = signal([]);
  public unreadCount: WritableSignal<number> = signal(0);

  // API Rest

  public getNotifications(): Observable<NotificationsSummary> {
    return this.http.get<NotificationsSummary>(`${this.baseUrl}`).pipe(
      tap((res) => {
        this.notifications.set(res.notifications);
        this.unreadCount.set(res.unreadCount);
      }),
    );
  }

  public markAsRead(id: string): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/${id}/read`, {}).pipe(
      tap(() => {
        this.notifications.update((items) =>
          items.map((n) => (n.notificationId === id ? { ...n, isRead: true } : n)),
        );
        this.unreadCount.update((v) => Math.max(0, v - 1));
      }),
    );
  }

  public markAllAsRead(): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/read-all`, {}).pipe(
      tap(() => {
        this.notifications.update((items) => items.map((n) => ({ ...n, isRead: true })));
        this.unreadCount.set(0);
      }),
    );
  }

  // NotificationHub Connection
  public async connectHub(): Promise<void> {
    if (this.hubConnection?.state === signalR.HubConnectionState.Connected) return;

    const hubUrl = environment.apiUrl.replace(/\/api\/?$/, "") + "/hubs/notifications";

    this.hubConnection = new signalR.HubConnectionBuilder()
      .withUrl(hubUrl, {
        accessTokenFactory: () => this.auth.currentUser()?.token ?? "",
      })
      .withAutomaticReconnect()
      .build();

    // Event: when a new notification is received
    this.hubConnection.on("ReceiveNotification", (item: NotificationItem) => {
      this.notifications.update((l) => [item, ...l]); // add new item

      this.unreadCount.update((c) => c + 1); // update count

      this.notificationReceivedSubject.next(item); // emit event

      // Show Alert
      this.alertS.show({
        title: "New Notification",
        message: item.message,
        url: item.destinationUrl
      });
    });

    // Start Connection
    await this.hubConnection.start();
  }

  // NotificationHub Disconnection
  public async disconnectHub(): Promise<void> {
    if (this.hubConnection) {
      await this.hubConnection.stop();
      this.hubConnection = undefined;
    }
  }
}
