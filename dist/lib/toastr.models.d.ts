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
export declare const DEFAULT_TOASTR_CONFIG: ToastrConfig;
//# sourceMappingURL=toastr.models.d.ts.map