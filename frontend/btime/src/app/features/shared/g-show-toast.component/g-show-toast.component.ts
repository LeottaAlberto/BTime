import { Component, inject } from "@angular/core";
import { AlertService } from "../../../core/services/alertMessage/alert.service";
import { Router } from "@angular/router";

@Component({
  selector: "g-show-toast",
  imports: [],
  templateUrl: "./g-show-toast.component.html",
  styleUrl: "./g-show-toast.component.css",
})
export class GShowToastComponent {
  public alert = inject(AlertService);
  public router = inject(Router);

  public onToastClick(): void {
    const targetUrl = this.alert.url();

    if (!targetUrl)
      return;

    this.alert.close();

    if (document.fullscreenElement)
      document.exitFullscreen().catch(() => {});

    this.router.navigateByUrl(targetUrl);
  }
}
