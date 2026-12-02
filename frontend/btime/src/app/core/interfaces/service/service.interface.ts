import { StatusType } from "../../enums/statusType.enum";

export interface AlertOptions {
  title: string;
  message: string;
  status?: StatusType;
  duration?: number;
  url?: string | null;
}

export interface GlobalErrorOption {
  title: string;
  message: string;
  statusCode?: number | null;
  statusText?: string;
  url?: string;
  method?: string;
  details?: string[];
  timestamp?: string;
}
