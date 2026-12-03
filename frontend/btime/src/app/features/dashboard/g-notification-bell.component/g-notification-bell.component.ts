import { Component, ElementRef, HostListener, inject, signal, viewChild } from "@angular/core";
import { NotificationService } from "../../../core/services/notifications/notification.service";
import { NotificationItem } from "../../../core/interfaces/notifications/notification.interface";
import { Router } from "@angular/router";
import { GButtonComponent } from "../../shared/g-button.component/g-button.component";
import { environment } from "../../../../environments/environment";

@Component({
  imports: [GButtonComponent],
  selector: "g-notification-bell",
  styleUrl: "./g-notification-bell.component.css",
  templateUrl: "./g-notification-bell.component.html",
})
export class GNotificationBellComponent {
  private route = inject(Router);
  private elRef = inject(ElementRef);
  public notifService = inject(NotificationService);
  public bellBtn = viewChild<ElementRef<HTMLButtonElement>>("bellBtn");

  public isOpen = signal(false);

  @HostListener("document:click", ["$event"])
  public onDocumentClick(event: MouseEvent): void {
    const target = event.target as Node | null;
    if (this.isOpen() && target && !this.elRef.nativeElement.contains(target))
      this.isOpen.set(false);
  }

  @HostListener("document:keydown.escape")
  public onEscapeKey(): void {
    if (!this.isOpen()) return;
    this.isOpen.set(false);
    this.bellBtn()?.nativeElement?.focus();
  }

  public getAvatarUrl(raw?: string | null): string | null {
    if (!raw) return null;
    if (raw.startsWith("http://") || raw.startsWith("https://")) return raw;
    if (raw.startsWith("/uploads")) {
      return `${environment.apiUrl.replace(/\/api\/?$/, "")}${raw}`;
    }
    return raw;
  }

  public toggleDropdown(event?: Event): void {
    event?.stopPropagation();
    this.isOpen.update((u) => !u);
  }

  public onNotificationClick(item: NotificationItem): void {
    this.isOpen.set(false);

    if (!item.isRead) {
      this.notifService.markAsRead(item.notificationId).subscribe();
    }

    if (item.destinationUrl != null) this.route.navigateByUrl(item.destinationUrl);
  }

  public onMarkAllRead(): void {
    this.notifService.markAllAsRead().subscribe();
  }

  public getNotificationTypeLabel(type: number): string {
    switch (type) {
      case 10:
        return "Friend Request";
      case 20:
        return "Friend Accepted";
      case 30:
        return "Watch Party";
      case 40:
        return "Folder Shared";
      case 50:
        return "System";
      default:
        return "Notification";
    }
  }

  public formatDate(dateStr: string): string {
    if (!dateStr) return "";

    const datePart = dateStr.split(/[T ]/)[0];
    if (datePart.includes("-")) {
      const [year, month, day] = datePart.split("-");
      return `${day}/${month}/${year}`;
    }

    return datePart;
  }
}
