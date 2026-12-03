import { Component, computed, effect, ElementRef, HostListener, inject, input, OnDestroy, OnInit, output, signal, viewChild, WritableSignal} from "@angular/core";
import { Router } from "@angular/router";
import { Subscription } from "rxjs";
import { EpisodeDetail, SaveProgressReq } from "../../../core/interfaces/dashboard/movies/movies.interface";
import { MediaType } from "../../../core/enums/mediaType.enum";
import { MovieService } from "../../../core/services/dashboard/movies.service";
import { WatchPartyService } from "../../../core/services/watchParty/watchParty.service";
import { ReceiveSyncAction } from "../../../core/interfaces/watchParty/watchParty.interface";
import { FriendService } from "../../../core/services/friends/friends.service";
import { AlertService } from "../../../core/services/alertMessage/alert.service";
import { Friend } from "../../../core/interfaces/friends/friends.interface";
import { StatusType } from "../../../core/enums/statusType.enum";
import { GButtonComponent } from "../../shared/g-button.component/g-button.component";
import { ButtonPosition } from "../../../core/enums/button/button-position.enum";
import { isTvAppBTimeClient, isTvClient } from "../../../core/services/deviceInfo/parseUserAgent.service";
import { GShowToastComponent } from "../../shared/g-show-toast.component/g-show-toast.component";

@Component({
  imports: [GButtonComponent, GShowToastComponent],
  selector: "g-custom-player",
  styleUrl: "./g-custom-player.component.css",
  templateUrl: "./g-custom-player.component.html",
})
export class GCustomPlayerComponent implements OnInit, OnDestroy {
  public videoRef = viewChild<ElementRef<HTMLVideoElement>>("videoPlayer");
  public playerContainer = viewChild<ElementRef<HTMLElement>>("playerContainer");
  public playBtn = viewChild<ElementRef<HTMLButtonElement>>("playBtn");
  public backBtn = viewChild<ElementRef<HTMLButtonElement>>("backBtn");
  public partyBtn = viewChild<ElementRef<HTMLButtonElement>>("partyBtn");
  public playerTimeline = viewChild<ElementRef<HTMLElement>>("playerTimelineBar");
  public playerControls = viewChild<ElementRef<HTMLElement>>("playerBottomControls");
  public partyPanel = viewChild<ElementRef<HTMLElement>>("partyPanel");
  public nextEpBtn = viewChild<ElementRef<HTMLButtonElement>>("nextEpBtn");
  public previewVideoRef = viewChild<ElementRef<HTMLVideoElement>>("previewVideo");
  public previewCanvasRef = viewChild<ElementRef<HTMLCanvasElement>>("previewCanvas");

  private readonly skipSeconds = 15;

  public readonly buttonPosition = ButtonPosition;

  public readonly isTv = isTvClient();
  public readonly isTvApp = isTvAppBTimeClient();

  private movS = inject(MovieService);
  private router = inject(Router);
  private friendS = inject(FriendService);
  private alertS = inject(AlertService);
  public partyS = inject(WatchPartyService);

  public episode = input<EpisodeDetail | null>(null);
  public mediaType = input<MediaType>(MediaType.Episode);
  public initialTime = input<number>(0);
  public isPlaying: WritableSignal<boolean> = signal(false);
  public isMuted: WritableSignal<boolean> = signal(false);
  public showControls: WritableSignal<boolean> = signal(false);
  public showPartyPanel: WritableSignal<boolean> = signal(false);
  public isFullscreen: WritableSignal<boolean> = signal(false);
  public volume: WritableSignal<number> = signal(1.0);
  public currentTime = signal<number>(0);
  public duration = signal<number>(0);
  public isDragging = signal<boolean>(false);
  public partyNotice = signal<string | null>("");
  public partyNoticeIcon = signal<string | null>("");
  public showPreview = signal<boolean>(false);
  public previewPercent = signal<number>(0);
  public previewTime = signal<number>(0);
  public isPreviewLoading = signal<boolean>(false);

  private previewTimer: ReturnType<typeof setTimeout> | null = null;
  public formattedPreviewTime = computed(() => this.formatSeconds(this.previewTime()));

  // Friends
  private friends: WritableSignal<Friend[]> = signal([]);
  public invitableFriends = computed(() => {
    const p = this.partyS.room()?.participants ?? [];

    return this.friends().filter(
      (f) => !p.some((p) => p.userId.toLowerCase() === f.userId.toLowerCase()),
    );
  });
  public invitedFriendIds: WritableSignal<Set<string>> = signal(new Set());

  private isRemoteSync = false;
  private syncSub?: Subscription;
  private lastEpisodeId?: string;
  private hasAutoFocusedNext = false;
  private hasTriedAutoFullscreen = false;

  private hideTimer: any;
  private saveTimer: any;

  public canControlPlayback = computed(() => {
    return !this.partyS.room() || this.partyS.canControl();
  });

  public showNextEpisodeButton = computed(() => {
    const hasNext = Boolean(this.episode()?.nextEpisodeId);
    const dur = this.duration();
    if (!hasNext || dur <= 0) return false;
    return this.progressPercent() >= 95;
  });

  constructor() {
    effect(() => {
      const epId = this.episode()?.id;
      if (epId && epId !== this.lastEpisodeId) {
        this.lastEpisodeId = epId;
        this.hasAutoFocusedNext = false;
        this.currentTime.set(0);
        this.duration.set(0);
        this.isPlaying.set(false);
        this.onTimelineLeave();
      }
    });

    effect(() => {
      if (!this.showControls()) {
        this.onTimelineLeave();
      }
    });

    effect(() => {
      const showNext = this.showNextEpisodeButton() && this.canControlPlayback();
      if (showNext && !this.hasAutoFocusedNext && !this.showControls() && !this.showPartyPanel()) {
        this.hasAutoFocusedNext = true;
        setTimeout(() => this.nextEpBtn()?.nativeElement?.focus(), 50);
      }
    });

    effect(() => {
      const init = this.initialTime();
      const video = this.videoRef()?.nativeElement;
      if (video && init > 0 && video.readyState >= 1) {
        if (Math.abs(video.currentTime - init) > 2) {
          video.currentTime = init;
          this.currentTime.set(init);
        }
      }
    });
  }

  public ngOnInit(): void {
    this.syncSub = this.partyS.syncAction$.subscribe((sync) => this.applyRemoteSync(sync));

    if (this.saveTimer) {
      clearInterval(this.saveTimer);
    }

    this.saveTimer = setInterval(() => {
      if (this.isPlaying()) {
        this.saveProgress();

        if (this.partyS.isHost()) {
          this.partyS.sendSyncAction("heartbeat", this.currentTime(), true);
        }
      }
    }, 10000);
  }

  public ngOnDestroy(): void {
    this.syncSub?.unsubscribe();
    if (this.saveTimer) {
      clearInterval(this.saveTimer);
    }

    if (this.previewTimer) {
      clearTimeout(this.previewTimer);
    }
    clearTimeout(this.hideTimer);
    this.saveProgress();
  }

  public onBackClick = output<void>();

  public formattedTime = computed(() => {
    const current = this.formatSeconds(this.currentTime());
    const total = this.formatSeconds(this.duration());
    return `${current} / ${total}`;
  });

  public slidePoint = computed(() => {
    return this.progressPercent();
  });

  private applyRemoteSync(sync: ReceiveSyncAction): void {
    const video = this.videoRef()?.nativeElement;
    if (!video) return;

    this.isRemoteSync = true;

    // Sposta il currentTime solo se è un "seek" esplicito o se lo sfasamento supera i 2 secondi
    if (sync.action === "seek" || Math.abs(video.currentTime - sync.currentTime) > 2) {
      video.currentTime = sync.currentTime;
      this.currentTime.set(sync.currentTime);
    }

    if (sync.action !== "heartbeat") {
      const label =
        sync.action === "play"
          ? "started the video"
          : sync.action === "pause"
            ? "stopped the video"
            : "moved the video";

      const icon =
        sync.action === "play" ? "play" : sync.action === "pause" ? "pause" : "arrow-down";

      this.partyNotice.set(`${sync.triggeredBy} ${label}`);
      this.partyNoticeIcon.set(`pi-${icon}`);
      setTimeout(() => this.partyNotice.set(null), 2500);
    }

    if (sync.isPlaying && video.paused) video.play().catch(() => {});
    else if (!sync.isPlaying && !video.paused) video.pause();

    setTimeout(() => (this.isRemoteSync = false), 250);
  }

  public async copyOnBoard(): Promise<void> {
    await navigator.clipboard.writeText(this.partyS.room()?.roomCode ?? "");
  }

  public enterFullscreen(): void {
    // TvAppBTime gestisce già il fullscreen nativo della WebView: chiamare requestFullscreen()
    // su Android WebView attiva onShowCustomView che rimpicciolisce il video e intercetta i tasti D-Pad.
    if (this.isTvApp || document.getElementById("__tvFsStyle")) return;

    const elem = this.playerContainer()?.nativeElement as any;
    if (!elem || document.fullscreenElement || (document as any).webkitFullscreenElement) return;

    if (elem.requestFullscreen) elem.requestFullscreen().catch(() => {});
    else if (elem.webkitRequestFullscreen) elem.webkitRequestFullscreen();
    else if (elem.msRequestFullscreen) elem.msRequestFullscreen();
  }

  public onLeaveParty() {
    this.partyS.leaveParty();
    this.showPartyPanel.set(false);
    this.invitedFriendIds.set(new Set());
  }

  // ==========================================================
  // FRIENDS MANAGEMENT
  // ==========================================================

  private loadFriends(): void {
    if (!this.partyS.isHost() && !this.partyS.canControl()) return;

    this.friendS.getFriends().subscribe((res) => {
      if (this.partyS.isHost() || this.partyS.canControl()) this.friends.set(res);
    });
  }

  public togglePartyPanel() {
    this.showPartyPanel.set(!this.showPartyPanel());

    if (this.showPartyPanel()) this.loadFriends();
  }

  public inviteFriend(friendUserId: string): void {
    const roomCode = this.partyS.room()?.roomCode;
    if (!roomCode) return;

    this.movS.inviteFriendToWatchParty(roomCode, friendUserId).subscribe({
      next: () => {
        this.alertS.show({
          title: "Invitation Sent",
          message: "Your friend has been invited to the watch party.",
          status: StatusType.Good,
        });
        const updatedSet = new Set(this.invitedFriendIds());
        updatedSet.add(friendUserId);
        this.invitedFriendIds.set(updatedSet);
      },
      error: (err) => {
        console.error("Error inviting friend:", err);
        this.alertS.show({
          title: "Invitation Failed",
          message: "There was an error sending the invitation. Please try again.",
          status: StatusType.Bad,
        });
      },
    });
  }

  // ==========================================================
  // PREVIEW MANAGEMENT
  // ==========================================================
  public onTimelineHover(event: MouseEvent): void {
    if (!this.canControlPlayback() || this.duration() <= 0) return;

    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const targetTime = ratio * this.duration();

    this.previewTime.set(targetTime);
    this.previewPercent.set(Math.max(8, Math.min(92, ratio * 100)));
    this.showPreview.set(true);
    this.isPreviewLoading.set(true);

    if (this.previewTimer) {
      clearTimeout(this.previewTimer);
    }

    this.previewTimer = setTimeout(() => {
      const previewVideo = this.previewVideoRef()?.nativeElement;
      if (!previewVideo || previewVideo.readyState < 1) {
        this.isPreviewLoading.set(false);
        return;
      }

      if (Math.abs(previewVideo.currentTime - targetTime) < 0.1) {
        this.onPreviewSeeked();
        return;
      }

      previewVideo.currentTime = targetTime;
    }, 100);
  }

  public onTimelineLeave(): void {
    if (this.previewTimer) {
      clearTimeout(this.previewTimer);
      this.previewTimer = null;
    }
    this.isDragging.set(false);
    this.isPreviewLoading.set(false);
    this.showPreview.set(false);
  }

  public onPreviewSeeked(): void {
    this.isPreviewLoading.set(false);
    if (!this.showPreview()) return;

    const video = this.previewVideoRef()?.nativeElement;
    const canvas = this.previewCanvasRef()?.nativeElement;
    if (!video || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  }

  // ==========================================================
  // GESTIONE TELECOMANDO SMART TV (FIRE TV, ANDROID TV, TIZEN, WEBOS)
  // ==========================================================
  @HostListener("document:keydown", ["$event"])
  public onTvKeyDown(event: KeyboardEvent): void {
    const key = event.key;
    const code = event.keyCode;

    const isSelect =
      key === "Enter" || key === "Select" || code === 13 || code === 23 || code === 66;
    const isPlayPause =
      key === "MediaPlayPause" ||
      key === "MediaPlay" ||
      key === "MediaPause" ||
      key === "Pause" ||
      key === " " ||
      code === 179 ||
      code === 250 ||
      code === 32 ||
      (code === 19 && key !== "ArrowUp" && key !== "Up");
    const isLeft = key === "ArrowLeft" || key === "Left" || code === 37 || code === 21;
    const isRight = key === "ArrowRight" || key === "Right" || code === 39 || code === 22;
    const isUp = key === "ArrowUp" || key === "Up" || code === 38 || code === 19;
    const isDown = key === "ArrowDown" || key === "Down" || code === 40 || code === 20;
    const isBack =
      key === "Escape" ||
      key === "GoBack" ||
      code === 27 ||
      code === 4 ||
      code === 10009 ||
      code === 461;
    const isFastForward = key === "MediaFastForward" || key === "MediaTrackNext" || code === 228;
    const isRewind = key === "MediaRewind" || key === "MediaTrackPrevious" || code === 227;

    // Se non è un tasto di navigazione o media, aggiorna solo l'attività utente
    if (
      !isSelect &&
      !isPlayPause &&
      !isLeft &&
      !isRight &&
      !isUp &&
      !isDown &&
      !isBack &&
      !isFastForward &&
      !isRewind
    ) {
      this.onUserActivity();
      return;
    }

    // 1. Tasto Back / Indietro del telecomando
    if (isBack) {
      event.preventDefault();
      event.stopPropagation();

      if (this.showPartyPanel()) {
        this.showPartyPanel.set(false);
        this.partyBtn()?.nativeElement?.focus();
      } else if (this.showControls()) this.showControls.set(false);
      else if (this.isFullscreen() && !this.isTv) this.toggleFullscreen();
      else this.onBackClick.emit();

      return;
    }

    if (this.isTv && !this.isTvApp && !this.isFullscreen() && !this.hasTriedAutoFullscreen) {
      this.hasTriedAutoFullscreen = true;
      this.enterFullscreen();
    }

    // 2. Tasto dedicato Play/Pausa
    if (isPlayPause) {
      event.preventDefault();
      event.stopPropagation();
      this.togglePlay();
      this.onUserActivity();
      return;
    }

    // 3. Tasti dedicati Rewind / FastForward
    if (isRewind) {
      event.preventDefault();
      event.stopPropagation();
      this.onSkip(false);
      return;
    }
    if (isFastForward) {
      event.preventDefault();
      event.stopPropagation();
      this.onSkip(true);
      return;
    }

    // 4. Se i controlli sono nascosti: risveglia l'interfaccia a schermo!
    if (!this.showControls()) {
      event.preventDefault();
      event.stopPropagation();

      const nextEpEl = this.nextEpBtn()?.nativeElement;
      if (isSelect && nextEpEl && document.activeElement === nextEpEl) {
        this.goToNextEpisode();
        return;
      }

      this.onUserActivity();

      if (isLeft) {
        this.onSkip(false);
      } else if (isRight) {
        this.onSkip(true);
      } else if (isSelect) {
        this.togglePlay();
      } else if (isUp && this.showNextEpisodeButton() && this.canControlPlayback() && nextEpEl) {
        nextEpEl.focus();
        return;
      }

      this.focusPlayButton();
      return;
    }

    // 5. Se i controlli sono già visibili:
    this.onUserActivity();

    const active = document.activeElement as HTMLElement | null;
    const isBackFocused = active === this.backBtn()?.nativeElement;
    const isPartyFocused = active === this.partyBtn()?.nativeElement;
    const nextEpEl = this.nextEpBtn()?.nativeElement;
    const isNextEpFocused = Boolean(nextEpEl && active === nextEpEl);
    const timelineEl = this.playerTimeline()?.nativeElement;
    const isTimelineFocused = active === timelineEl;
    const bottomEl = this.playerControls()?.nativeElement;
    const bottomButtons = bottomEl
      ? Array.from(bottomEl.querySelectorAll<HTMLElement>("button:not([disabled])"))
      : [];
    const bottomIndex = active ? bottomButtons.indexOf(active) : -1;
    const panelEl = this.partyPanel()?.nativeElement;
    const panelButtons = panelEl
      ? Array.from(panelEl.querySelectorAll<HTMLElement>("button:not([disabled])"))
      : [];
    const panelIndex = active ? panelButtons.indexOf(active) : -1;

    // Recupero automatico del focus se perso su body / container (es. dopo ingresso in fullscreen)
    const containerEl = this.playerContainer()?.nativeElement;
    if (
      (isLeft || isRight || isUp || isDown) &&
      (!active || active === document.body || active === containerEl)
    ) {
      event.preventDefault();
      if (this.canControlPlayback() && this.playBtn()?.nativeElement) {
        this.playBtn()?.nativeElement?.focus();
      } else {
        (bottomButtons[0] ?? this.backBtn()?.nativeElement)?.focus();
      }
      return;
    }

    // Spostamento orizzontale nella barra superiore tra Back e Start Party
    if (isBackFocused && isRight) {
      event.preventDefault();
      this.partyBtn()?.nativeElement?.focus();
      return;
    }
    if (isPartyFocused && isLeft) {
      event.preventDefault();
      this.backBtn()?.nativeElement?.focus();
      return;
    }

    // Ingresso e navigazione interna al pannello Watch Party aperto
    if (isPartyFocused && isDown && this.showPartyPanel() && panelButtons.length > 0) {
      event.preventDefault();
      panelButtons[0].focus();
      panelButtons[0].scrollIntoView({ block: "nearest" });
      return;
    }

    if (panelIndex !== -1) {
      if (isDown || isRight) {
        event.preventDefault();
        if (panelIndex < panelButtons.length - 1) {
          const next = panelButtons[panelIndex + 1];
          next.focus();
          next.scrollIntoView({ block: "nearest" });
        }
        return;
      }
      if (isUp || isLeft) {
        event.preventDefault();
        if (panelIndex > 0) {
          const prev = panelButtons[panelIndex - 1];
          prev.focus();
          prev.scrollIntoView({ block: "nearest" });
        } else {
          this.partyBtn()?.nativeElement?.focus();
        }
        return;
      }
    }

    if (isRight && bottomIndex !== -1 && bottomIndex < bottomButtons.length - 1) {
      event.preventDefault();
      bottomButtons[bottomIndex + 1].focus();
      return;
    }

    if (isLeft && bottomIndex > 0) {
      event.preventDefault();
      bottomButtons[bottomIndex - 1].focus();
      return;
    }

    // Navigazione verticale a 3 piani: Piano Alto (Back/Party) <-> (Next Episode) <-> Timeline <-> Piano Basso (Bottom Controls)
    if ((isBackFocused || isPartyFocused) && isDown) {
      event.preventDefault();
      if (isPartyFocused && this.showNextEpisodeButton() && this.canControlPlayback() && nextEpEl) {
        nextEpEl.focus();
      } else if (this.canControlPlayback() && timelineEl) {
        timelineEl.focus();
      } else {
        bottomButtons[0]?.focus();
      }
      return;
    }

    if (isNextEpFocused) {
      if (isUp) {
        event.preventDefault();
        (this.partyBtn()?.nativeElement ?? this.backBtn()?.nativeElement)?.focus();
        return;
      }
      if (isDown) {
        event.preventDefault();
        if (timelineEl && this.canControlPlayback()) {
          timelineEl.focus();
        } else {
          this.focusPlayButton();
        }
        return;
      }
      if (isLeft) {
        event.preventDefault();
        this.backBtn()?.nativeElement?.focus();
        return;
      }
    }

    if (isTimelineFocused) {
      if (isUp) {
        event.preventDefault();
        if (this.showNextEpisodeButton() && this.canControlPlayback() && nextEpEl) {
          nextEpEl.focus();
        } else {
          this.backBtn()?.nativeElement?.focus();
        }
        return;
      }
      if (isDown) {
        event.preventDefault();
        this.focusPlayButton();
        return;
      }
    }

    if (bottomIndex !== -1 && isUp) {
      event.preventDefault();
      if (this.canControlPlayback() && timelineEl) {
        timelineEl.focus();
      } else {
        const activeRect = active!.getBoundingClientRect();
        if (activeRect.left > window.innerWidth / 2 && this.partyBtn()?.nativeElement) {
          this.partyBtn()?.nativeElement?.focus();
        } else {
          this.backBtn()?.nativeElement?.focus();
        }
      }
      return;
    }

    // Se preme Select / OK su un elemento non-pulsante, aziona il Play/Pausa
    if (isSelect) {
      const active = document.activeElement as HTMLElement | null;

      if (
        (code === 23 || key === "Select") &&
        key !== "Enter" &&
        active &&
        (active.tagName == "BUTTON" || active.getAttribute("role") == "button")
      ) {
        event.preventDefault();
        active.click();
        return;
      }

      if (
        !active ||
        (active.tagName !== "BUTTON" &&
          active.tagName !== "INPUT" &&
          active.getAttribute("role") !== "button")
      ) {
        event.preventDefault();
        this.togglePlay();
      }
    }
  }

  @HostListener("document:fullscreenchange")
  @HostListener("document:webkitfullscreenchange")
  @HostListener("document:msfullscreenchange")
  public onFullscreenChange(): void {
    const isFs = Boolean(
      document.fullscreenElement ||
      (document as any).webkitFullscreenElement ||
      (document as any).msFullscreenElement,
    );
    this.isFullscreen.set(isFs);

    if (isFs) {
      // In fullscreen assicura che il focus rimanga catturato dall'interfaccia player
      setTimeout(() => {
        this.focusPlayButton();
      }, 100);
    }
  }

  public focusPlayButton(): void {
    setTimeout(() => {
      if (this.canControlPlayback() && this.playBtn()?.nativeElement) {
        this.playBtn()?.nativeElement?.focus();
        return;
      }
      const bottomEl = this.playerControls()?.nativeElement;
      const firstActive = bottomEl?.querySelector<HTMLElement>("button:not([disabled])");
      (firstActive ?? this.backBtn()?.nativeElement)?.focus();
    }, 50);
  }

  public togglePlay(): void {
    if (!this.canControlPlayback()) return;

    const video = this.videoRef()?.nativeElement;
    if (!video) return;

    if (video.paused) {
      video.play().catch((err) => console.warn("Errore video.play():", err));
    } else {
      video.pause();
    }
  }

  public toggleMute(): void {
    this.isMuted.set(!this.isMuted());
  }

  public onVideoPlay(): void {
    if (this.partyS.room() && !this.isRemoteSync) {
      const time = this.videoRef()?.nativeElement.currentTime ?? this.currentTime();
      this.partyS.sendSyncAction("play", time, true);
    }

    if (this.isTv && !this.isTvApp && !this.isFullscreen() && !this.hasTriedAutoFullscreen) {
      this.hasTriedAutoFullscreen = true;
      this.enterFullscreen();
    }

    this.isPlaying.set(true);
    // Nascondi i comandi dopo un breve intervallo quando parte
    this.onUserActivity();
  }

  public onVideoPause(): void {
    if (this.partyS.room() && !this.isRemoteSync) {
      const time = this.videoRef()?.nativeElement.currentTime ?? this.currentTime();
      this.partyS.sendSyncAction("pause", time, false);
    }

    this.isPlaying.set(false);
    this.showControls.set(true);
    clearTimeout(this.hideTimer);
    this.saveProgress();
    this.focusPlayButton();
  }

  public onLoadedMetadata(): void {
    const video = this.videoRef()?.nativeElement;
    if (!video) return;

    this.duration.set(video.duration);

    if (this.initialTime() > 0 && this.initialTime() < video.duration) {
      video.currentTime = this.initialTime();
      this.currentTime.set(this.initialTime());
    }

    const activeRoom = this.partyS.room();
    if (activeRoom) {
      this.isRemoteSync = true;
      if (activeRoom.isPlaying) {
        video.play().catch(() => {
          this.showControls.set(true);
          this.focusPlayButton();
        });
      } else {
        video.pause();
        this.isPlaying.set(false);
        this.showControls.set(true);
      }
      setTimeout(() => (this.isRemoteSync = false), 250);
      return;
    }

    // Tenta l'avvio della riproduzione
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch((err) => {
        console.warn("Autoplay bloccato dalla policy del browser:", err);
        // Se il browser blocca l'autoplay, mostra immediatamente i comandi con il tasto Play focalizzato
        this.showControls.set(true);
        this.focusPlayButton();
      });
    }
  }

  public onTimeUpdate(): void {
    const video = this.videoRef()?.nativeElement;
    if (video) {
      this.currentTime.set(video.currentTime);
    }
  }

  public onVolumeChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.volume.set(parseFloat(target.value));

    if (this.volume() === 0) {
      this.isMuted.set(true);
    } else {
      this.isMuted.set(false);
    }
  }

  public onVideoEnded(): void {
    this.isPlaying.set(false);
    this.currentTime.set(this.duration());
    this.showControls.set(true);
    this.saveProgress();
  }

  public onUserActivity(): void {
    this.showControls.set(true);
    clearTimeout(this.hideTimer);

    this.hideTimer = setTimeout(() => {
      // Non nascondere se l'utente sta trascinando la barra, il video è in pausa o il pannello party è aperto
      if (!this.isDragging() && this.isPlaying() && !this.showPartyPanel()) {
        this.showControls.set(false);
      }
    }, 4000);
  }

  public async onStartParty(): Promise<void> {
    const epId = this.episode()?.id;
    if (!epId) return;

    await this.partyS.createParty(epId, this.mediaType());
    await this.partyS.sendSyncAction("seek", this.currentTime(), this.isPlaying());
    this.showPartyPanel.set(true);
    this.onUserActivity();
    this.loadFriends();
    setTimeout(() => this.partyBtn()?.nativeElement?.focus(), 50);
  }

  public async goToNextEpisode(): Promise<void> {
    if (!this.canControlPlayback()) return;

    const nextId = this.episode()?.nextEpisodeId;
    if (!nextId) return;

    this.saveProgress();

    if (this.partyS.room()) {
      await this.partyS.changeMedia(nextId, MediaType.Episode);
    } else {
      this.router.navigate(["/dashboard/movies/watch", nextId]);
    }
  }

  public toggleFullscreen(): void {
    const elem = this.playerContainer()?.nativeElement as any;

    if (!elem) return;

    if (!document.fullscreenElement && !(document as any).webkitFullscreenElement)
      this.enterFullscreen();
    else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      } else if ((document as any).webkitExitFullscreen) {
        (document as any).webkitExitFullscreen();
      } else if ((document as any).msExitFullscreen) {
        (document as any).msExitFullscreen();
      }
    }
  }

  public onSkip(isForward: boolean): void {
    if (!this.canControlPlayback()) return;

    const video = this.videoRef()?.nativeElement;
    if (!video) return;

    const newTime = isForward
      ? video.currentTime + this.skipSeconds
      : video.currentTime - this.skipSeconds;

    video.currentTime = Math.max(0, Math.min(newTime, video.duration));
    this.onUserActivity();

    if (this.partyS.room() && !this.isRemoteSync) {
      const time = this.videoRef()?.nativeElement.currentTime ?? this.currentTime();
      this.partyS.sendSyncAction("seek", time, this.isPlaying());
    }
  }

  public seekTo(event: MouseEvent): void {
    if (!this.canControlPlayback()) return;

    const video = this.videoRef()?.nativeElement;
    if (!video || !video.duration) return;

    const bar = event.currentTarget as HTMLElement;
    const rect = bar.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, clickX / rect.width));
    this.currentTime.set(percentage * video.duration);
    video.currentTime = percentage * video.duration;

    if (this.partyS.room() && !this.isRemoteSync) {
      const time = this.videoRef()?.nativeElement.currentTime ?? this.currentTime();
      this.partyS.sendSyncAction("seek", time, this.isPlaying());
    }
  }

  private formatSeconds(seconds: number): string {
    if (!seconds || isNaN(seconds)) return "0:00";

    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);

    const mDisplay = m < 10 && h > 0 ? `0${m}` : m;
    const sDisplay = s < 10 ? `0${s}` : s;

    return h > 0 ? `${h}:${mDisplay}:${sDisplay}` : `${mDisplay}:${sDisplay}`;
  }

  private progressPercent(): number {
    return this.duration() > 0 ? (this.currentTime() / this.duration()) * 100 : 0;
  }

  private saveProgress(): void {
    if (!this.episode()?.id || this.duration() <= 0) return;

    const req: SaveProgressReq = {
      Id: this.episode()?.id ?? "",
      ProgressSecond: Math.floor(this.currentTime()),
      Duration: Math.floor(this.duration()),
      Type: this.mediaType(),
    };

    this.movS.saveProgress(req).subscribe({
      error: (err) => console.error("Errore salvataggio progresso:", err),
    });
  }
}
