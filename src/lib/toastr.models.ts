export type ToastrType = 'success' | 'error' | 'warning' | 'info';

export interface ToastrOptions {
  durationMs?: number;
  dismissible?: boolean;
}

export interface ToastrItem {
  id: string;
  type: ToastrType;
  title?: string;
  message: string;
  dismissible: boolean;
  durationMs: number;
}

export interface ToastrConfig {
  maxVisible: number;
  defaultDurationMs: number;
  dismissibleByDefault: boolean;
  newestOnTop: boolean;
}

export const DEFAULT_TOASTR_CONFIG: ToastrConfig = {
  maxVisible: 4,
  defaultDurationMs: 3500,
  dismissibleByDefault: true,
  newestOnTop: true
};