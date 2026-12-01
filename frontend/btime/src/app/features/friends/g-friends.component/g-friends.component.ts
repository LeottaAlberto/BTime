import { Component, DestroyRef, inject, OnInit, signal, WritableSignal } from "@angular/core";
import { FriendService } from "../../../core/services/friends/friends.service";
import { AlertService } from "../../../core/services/alertMessage/alert.service";
import { Friend, FriendRequest, UserSearchResult } from "../../../core/interfaces/friends/friends.interface";
import { catchError, debounceTime, distinctUntilChanged, of, Subject, switchMap, tap } from "rxjs";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { StatusType } from "../../../core/enums/statusType.enum";
import { GSearchInputComponent } from "../../shared/g-search-input.component/g-search-input.component";
import { GButtonComponent } from "../../shared/g-button.component/g-button.component";
import { ButtonPosition } from "../../../core/enums/button/button-position.enum";
import { NotificationService } from "../../../core/services/notifications/notification.service";
import { environment } from "../../../../environments/environment";

@Component({
  imports: [GSearchInputComponent, GButtonComponent],
  selector: "g-friends",
  styleUrl: "./g-friends.component.css",
  templateUrl: "./g-friends.component.html",
})
export class GFriendsComponent implements OnInit {
  friendService = inject(FriendService);
  alertService = inject(AlertService);
  destroyRef = inject(DestroyRef);
  notificationService = inject(NotificationService);

  private searchSubject = new Subject<string>();

  public readonly ButtonPosition = ButtonPosition;
  public getAvatarUrl(raw?: string | null): string | null {
    if (!raw)
      return null;
    if (raw.startsWith("http://") || raw.startsWith("https://")) return raw;
    if (raw.startsWith("/uploads")) {
      return `${environment.apiUrl.replace(/\/api\/?$/, "")}${raw}`;
    }
    return raw;
  }

  public searchResults: WritableSignal<UserSearchResult[]> = signal([]);
  public pendingRequests: WritableSignal<FriendRequest[]> = signal([]);
  public friends: WritableSignal<Friend[]> = signal([]);
  public searchQuery: WritableSignal<string> = signal("");
  public isSearching: WritableSignal<boolean> = signal(false);

  public ngOnInit(): void {
    this.loadPendingRequests();
    this.loadFriends();
    this.searchSubject
      .pipe(
        debounceTime(350),
        distinctUntilChanged(),
        tap(() => this.isSearching.set(true)),
        switchMap((query) =>
          !query.trim()
            ? of([])
            : this.friendService.searchUsers(query).pipe(catchError(() => of([]))),
        ),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((res) => {
        this.searchResults.set(res);
        this.isSearching.set(false);
      });

    this.notificationService.notificationReceived$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((notification) => {
        if (notification.type === 10) {
          this.loadPendingRequests();
        } else if (notification.type === 20) {
          this.loadFriends();
        }
      });
  }

  public onSearchChange(query: string): void {
    this.searchQuery.set(query);

    if (!query.trim()) this.searchResults.set([]);

    this.searchSubject.next(query);
  }

  public sendRequest(targetId: string): void {
    this.friendService.sendFriendRequest(targetId).subscribe({
      next: (res) => {
        this.alertService.show({
          title: "Friend Request",
          message: res.message,
          status: StatusType.Good,
        });
        this.searchResults.update((r) =>
          r.map((u) => (u.userId === targetId ? { ...u, relationshipStatus: "PendingSent" } : u)),
        );
      },
      error: (err) => {
        this.alertService.show({
          title: "Friend Request",
          message: err.error?.message ?? "Failed to send friend request.",
          status: StatusType.Bad,
        });
      },
    });
  }

  public respondToRequest(friendshipId: string, isAccepted: boolean): void {
    this.friendService.respondFriendRequest(friendshipId, isAccepted).subscribe({
      next: (res) => {
        this.alertService.show({
          title: "Friend Request",
          message: res.message,
          status: StatusType.Good,
        });
        this.pendingRequests.update((rr) => rr.filter((r) => r.friendshipId !== friendshipId));

        if (isAccepted) this.loadFriends();
      },
      error: (err) => {
        this.alertService.show({
          title: "Friend Request",
          message: err.error?.message ?? "Failed to respond to request.",
          status: StatusType.Bad,
        });
      },
    });
  }

  private loadPendingRequests(): void {
    this.friendService.getPendingRequests().subscribe((res) => this.pendingRequests.set(res));
  }

  private loadFriends(): void {
    this.friendService.getFriends().subscribe((res) => this.friends.set(res));
  }
}
