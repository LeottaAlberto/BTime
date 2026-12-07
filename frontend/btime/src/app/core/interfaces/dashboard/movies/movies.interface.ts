import { MediaType } from "../../../enums/mediaType.enum";

export interface HeroBannerRes {
  heroTitle: string;
  icon: string;
  description: string;
  tags: string[];
}

export interface WatchingMovies {
  id: string;
  title: string;
  icon: string;
  minuteLeft: number;
  totMinute: number;
  /** Percentuale di avanzamento da 0 a 100 (per la barra di progresso viola) */
  progress: number;
  /** Secondo esatto in cui è stata interrotta la riproduzione */
  stoppedAtSeconds?: number;
  lastWatchedAt?: string;
  season?: number;
  episode?: number;
  epName?: string;
  mediaType?: "movie" | "episode" | "series";
}

export interface MovieCard {
  id: string;
  title: string;
  icon: string;
  description?: string;
  duration?: number;
  releaseYear?: number;
  viewCount?: number;
  tags?: string[];
  stoppedAtSeconds?: number;
  progress?: number;
  isCompleted?: boolean;
}

export interface SeriesCard {
  id: string;
  title: string;
  icon: string;
  description?: string;
  seasonsCount: number;
  releaseYear?: number;
  rating?: number;
  tags?: string[];
}

export interface EpisodeDetail {
  id: string;
  episodeNumber: number;
  title: string;
  description?: string;
  duration?: number;
  path: string;
  icon?: string;
  stoppedAtSeconds?: number;
  progress?: number;
  isCompleted?: boolean;
  nextEpisodeId?: string;
  nextEpisodeTitle?: string;
  seriesId?: string;
}

export interface SeasonDetail {
  id: string;
  seasonNumber: number;
  title?: string;
  episodesCount: number;
  episodes: EpisodeDetail[];
}

export interface SeriesDetail {
  id: string;
  title: string;
  icon: string;
  description?: string;
  seasonsCount: number;
  releaseYear?: number;
  rating?: number;
  tags: string[];
  seasons: SeasonDetail[];
}

export interface SaveProgressReq {
  Id: string;
  Type: MediaType;
  Duration: number;
  ProgressSecond: number;
}
