import { Component, effect, inject, OnInit, signal } from "@angular/core";
import { Router } from "@angular/router";
import { GTopNavBarComponent } from "../../dashboard/g-top-nav-bar.component/g-top-nav-bar.component";
import { GHeroBannerComponent } from "../g-hero-banner.component/g-hero-banner.component";
import { GMediaRowComponent } from "../g-media-row.component/g-media-row.component";
import { MovieService } from "../../../core/services/dashboard/movies.service";
import { WatchPartyService } from "../../../core/services/watchParty/watchParty.service";
import { AlertService } from "../../../core/services/alertMessage/alert.service";
import { MediaType } from "../../../core/enums/mediaType.enum";
import { StatusType } from "../../../core/enums/statusType.enum";

@Component({
  imports: [GTopNavBarComponent, GHeroBannerComponent, GMediaRowComponent],
  selector: "g-movies",
  styleUrl: "./g-movies.component.css",
  templateUrl: "./g-movies.component.html",
})
export class GMoviesComponent implements OnInit {
  public movS = inject(MovieService);
  public partyS = inject(WatchPartyService);
  private alertS = inject(AlertService);
  private router = inject(Router);
  public isJoining = signal(false);
  public markingFilmIds = signal<Set<string>>(new Set());

  constructor() {
    effect(() => {
      const room = this.partyS.room();
      if (this.isJoining() && room?.mediaId) {
        this.isJoining.set(false);
        this.router.navigate(["/dashboard/movies/watch", room.mediaId]);
      }
    });
  }

  public ngOnInit(): void {
    this.movS.getContinueWatchingMovies().subscribe();
    this.movS.getFilms().subscribe();
    this.movS.getTvSeries().subscribe();
  }

  public async joinWatchParty(code: string): Promise<void> {
    const trimmed = code.trim().toUpperCase();
    if (!trimmed) return;

    this.partyS.error.set(null);
    this.isJoining.set(true);
    try {
      await this.partyS.joinParty(trimmed);
    } catch {
      this.isJoining.set(false);
    }
  }

  public onMarkFilmSeen(filmId: string): void {
    const film = (this.movS.films() ?? []).find((f) => f.id === filmId);
    if (!film || this.markingFilmIds().has(filmId)) return;

    const durationSeconds = this.movS.resolveDurationSeconds(film.duration);

    this.markingFilmIds.update((ids) => {
      const next = new Set(ids);
      next.add(filmId);
      return next;
    });

    const clearMarking = () => {
      this.markingFilmIds.update((ids) => {
        const next = new Set(ids);
        next.delete(filmId);
        return next;
      });
    };

    this.movS.saveProgress({
      Id: filmId,
      Type: MediaType.Movie,
      Duration: durationSeconds,
      ProgressSecond: durationSeconds,
    }).subscribe({
      next: () => {
        clearMarking();

        this.movS.films.update((list) =>
          (list ?? []).map((item) =>
            item.id === filmId
              ? { ...item, isCompleted: true, progress: 100, stoppedAtSeconds: durationSeconds }
              : item,
          ),
        );

        this.movS.watMovs.update((list) =>
          (list ?? []).filter((item) => !(item.id === filmId && item.mediaType === "movie")),
        );
      },
      error: () => {
        clearMarking();
        this.alertS.show({
          title: "Films",
          message: "Unable to mark film as seen. Please try again.",
          status: StatusType.Bad,
        });
      },
    });
  }
}
