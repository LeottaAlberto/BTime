import { HttpClient, HttpContext } from "@angular/common/http";
import { inject, Injectable, signal, WritableSignal } from "@angular/core";
import { Observable, tap } from "rxjs";
import {
  EpisodeDetail,
  HeroBannerRes,
  MovieCard,
  SaveProgressReq,
  SeriesCard,
  SeriesDetail,
  WatchingMovies,
} from "../../interfaces/dashboard/movies/movies.interface";
import { environment } from "../../../../environments/environment";
import { SKIP_LOADING } from "../../http/http-context.tokens";

@Injectable({ providedIn: "root" })
export class MovieService {
  private http = inject(HttpClient);
  public movieBanner: WritableSignal<HeroBannerRes | null> = signal(null);
  public watMovs: WritableSignal<WatchingMovies[] | null> = signal([]);
  public films: WritableSignal<MovieCard[] | null> = signal([]);
  public series: WritableSignal<SeriesCard[] | null> = signal([]);

  public loadMovieBanner(): Observable<HeroBannerRes> {
    return this.http.get<HeroBannerRes>(`${environment.apiUrl}/dashboard/movies/hero-banner`).pipe(
      tap({
        next: (res) => {
          this.movieBanner.set(res);
          console.log(this.movieBanner()?.icon);
        },
        error: () => {
          this.movieBanner.set(null);
        },
      }),
    );
  }

  public getContinueWatchingMovies(): Observable<WatchingMovies[]> {
    return this.http
      .get<WatchingMovies[]>(`${environment.apiUrl}/dashboard/movies/watching-movies`)
      .pipe(
        tap({
          next: (res) => {
            this.watMovs.set(res);
          },
          error: () => {
            this.watMovs.set([]);
          },
        }),
      );
  }

  public getFilms(): Observable<MovieCard[]> {
    return this.http.get<MovieCard[]>(`${environment.apiUrl}/dashboard/movies/films`).pipe(
      tap({
        next: (res) => {
          this.films.set(res);
        },
        error: () => {
          this.films.set([]);
        },
      }),
    );
  }

  public getTvSeries(): Observable<SeriesCard[]> {
    return this.http.get<SeriesCard[]>(`${environment.apiUrl}/dashboard/movies/series`).pipe(
      tap({
        next: (res) => {
          this.series.set(res);
        },
        error: () => {
          this.series.set([]);
        },
      }),
    );
  }

  public getSeriesDetail(id: string): Observable<SeriesDetail> {
    return this.http.get<SeriesDetail>(`${environment.apiUrl}/dashboard/movies/series/${id}`);
  }

  public getEpisodeById(id: string): Observable<EpisodeDetail> {
    return this.http.get<EpisodeDetail>(`${environment.apiUrl}/dashboard/movies/episodes/${id}`);
  }

  public getFilmById(id: string): Observable<EpisodeDetail> {
    return this.http.get<EpisodeDetail>(`${environment.apiUrl}/dashboard/movies/films/${id}`);
  }

  public getWatchPartyStatus(roomCode: string): Observable<{ isActive: boolean; mediaId?: string; mediaType?: number; roomCode?: string; message?: string}> {
    return this.http.get<{
      isActive: boolean;
      mediaId?: string;
      mediaType?: number;
      roomCode?: string;
      message?: string;
    }>(`${environment.apiUrl}/dashboard/movies/watch-party/${roomCode}/status`);
  }

  public saveProgress(req: SaveProgressReq): Observable<any> {
    return this.http.post<any>(`${environment.apiUrl}/dashboard/movies/save-progress`, req, {context: new HttpContext().set(SKIP_LOADING, true)});
  }

  /**
   * Converte la durata restituita dal backend (> 300 già in secondi, <= 300 in minuti)
   * garantendo almeno 60 secondi per i contenuti privi di durata in DB.
   */
  public resolveDurationSeconds(duration?: number): number {
    const raw = duration ?? 0;
    return raw > 300 ? raw : (raw > 0 ? raw * 60 : 60);
  }

  public inviteFriendToWatchParty(roomCode: string, friendUserId: string): Observable<void> {
    return this.http.post<void>(`${environment.apiUrl}/dashboard/movies/watch-party/${roomCode}/invite/${friendUserId}`,{},);
  }
}
