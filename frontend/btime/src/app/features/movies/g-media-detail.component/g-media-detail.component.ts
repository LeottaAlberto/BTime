import { Component, computed, inject, input, OnInit, signal, WritableSignal } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { MovieService } from "../../../core/services/dashboard/movies.service";
import { EpisodeDetail, SeasonDetail, SeriesCard, SeriesDetail } from "../../../core/interfaces/dashboard/movies/movies.interface";
import { environment } from "../../../../environments/environment";
import { GSeasonTabComponent } from "../g-season-tab.component/g-season-tab.component";
import { GEpisodeCardComponent } from "../g-episode-card.component/g-episode-card.component";
import { MediaType } from "../../../core/enums/mediaType.enum";
import { AlertService } from "../../../core/services/alertMessage/alert.service";
import { StatusType } from "../../../core/enums/statusType.enum";

@Component({
  imports: [GSeasonTabComponent, GEpisodeCardComponent],
  selector: "g-media-detail",
  styleUrl: "./g-media-detail.component.css",
  templateUrl: "./g-media-detail.component.html",
})
export class GMediaDetailComponent implements OnInit {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private alertS = inject(AlertService);
  public movS = inject(MovieService);

  public id = input<string>("");

  public seriesDetail: WritableSignal<SeriesDetail | null> = signal(null);
  public selectedSeason: WritableSignal<SeasonDetail | null> = signal(null);
  public tvInfo: WritableSignal<SeriesCard | null> = signal(null);
  public isLoading: WritableSignal<boolean> = signal(true);
  public markingEpisodeIds: WritableSignal<Set<string>> = signal(new Set());

  public resolvedIcon = computed(() => {
    const raw = this.seriesDetail()?.icon || this.tvInfo()?.icon;
    if (!raw) return "/hero-banner-fallback.jpg";
    if (raw.startsWith("http://") || raw.startsWith("https://")) return raw;
    if (raw.startsWith("/uploads")) {
      const backendOrigin = environment.apiUrl.replace(/\/api\/?$/, "");
      return `${backendOrigin}${raw}`;
    }
    return raw;
  });

  public ngOnInit(): void {
    const targetId = this.id() || this.route.snapshot.paramMap.get("id") || "";

    // 1. Inizializzazione immediata da dati in cache (se già caricati)
    if (targetId) {
      const cached = (this.movS.series() ?? []).find(
        (v) => v.id.toLowerCase() === targetId.toLowerCase()
      );
      if (cached) {
        this.tvInfo.set(cached);
      }
    }

    // 2. Chiamata API per ottenere tutti i dettagli con stagioni ed episodi
    if (targetId) {
      this.movS.getSeriesDetail(targetId).subscribe({
        next: (detail) => {
          this.seriesDetail.set(detail);
          this.tvInfo.set(detail);
          if (detail.seasons && detail.seasons.length > 0) {
            this.selectedSeason.set(detail.seasons[0]);
          }
          this.isLoading.set(false);
        },
        error: (err) => {
          console.warn("Dettagli serie non trovati con ID, tento fallback su lista...", err);
          this.fallbackLoad(targetId);
        },
      });
    } else {
      this.fallbackLoad("");
    }
  }

  public close(): void {
    this.router.navigate(["dashboard/movies"])
  }

  public playEpisode(ep: EpisodeDetail): void {
    const resumeTime =
      !ep.isCompleted && ep.stoppedAtSeconds && ep.stoppedAtSeconds > 0
        ? ep.stoppedAtSeconds
        : 0;

    this.router.navigate(["/dashboard/movies/watch", ep.id], {
      state: {
        episode: ep,
        stoppedAtSeconds: resumeTime,
      },
    });
  }

  private fallbackLoad(targetId: string): void {
    this.movS.getTvSeries().subscribe({
      next: (value) => {
        const tv = targetId
          ? (value ?? []).find((v) => v.id.toLowerCase() === targetId.toLowerCase())
          : (value ?? [])[0];
        if (tv) {
          this.tvInfo.set(tv);
        }
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      },
    });
  }

  public selectSeason(season: SeasonDetail): void {
    this.selectedSeason.set(season);
  }

  public resolveEpisodeIcon(ep: EpisodeDetail): string {
    const raw = ep.icon || this.resolvedIcon();
    if (!raw) return "/hero-banner-fallback.jpg";
    if (raw.startsWith("http://") || raw.startsWith("https://")) return raw;
    if (raw.startsWith("/uploads")) {
      const backendOrigin = environment.apiUrl.replace(/\/api\/?$/, "");
      return `${backendOrigin}${raw}`;
    }
    return raw;

  }

  public onMarkEpisodeSeen(ep: EpisodeDetail): void {
    const selEp = this.selectedSeason()?.episodes.find(e => e.id === ep.id);

    if (!selEp || this.markingEpisodeIds().has(selEp.id))
      return;

    const durationSeconds = this.movS.resolveDurationSeconds(selEp.duration);

    this.markingEpisodeIds.update((ids) => {
      const next = new Set(ids);
      next.add(selEp.id);
      return next;
    });

    const clearMarking = () => {
      this.markingEpisodeIds.update((ids) => {
        const next = new Set(ids);
        next.delete(selEp.id);
        return next;
      });
    };

    this.movS.saveProgress({
      Duration: durationSeconds,
      Id: selEp.id,
      ProgressSecond: durationSeconds,
      Type: MediaType.Episode
    }).subscribe({
      next: () => {
        clearMarking();

        const markEpisode = (episodes: EpisodeDetail[]) =>
          episodes.map((e) =>
            e.id === selEp.id
              ? { ...e, isCompleted: true, progress: 100, stoppedAtSeconds: durationSeconds }
              : e,
          );

        this.selectedSeason.update((s) =>
          s ? { ...s, episodes: markEpisode(s.episodes) } : s,
        );

        this.seriesDetail.update((detail) => {
          if (!detail) return detail;
          const activeSeasonId = this.selectedSeason()?.id;
          return {
            ...detail,
            seasons: detail.seasons.map((season) =>
              season.id === activeSeasonId
                ? { ...season, episodes: markEpisode(season.episodes) }
                : season,
            ),
          };
        });

        this.movS.watMovs.update((list) =>
          (list ?? []).filter((item) => !(item.id === selEp.id && item.mediaType === "episode")),
        );
      },
      error: () => {
        clearMarking();
        this.alertS.show({
          title: "Episodes",
          message: "Unable to mark episode as seen. Please try again.",
          status: StatusType.Bad,
        });
      },
    });
  }
}
