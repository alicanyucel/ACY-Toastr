export type ToasrtrType = 'success' | 'error' | 'warning' | 'info';
export interface ToasrtrOptions {
    durationMs?: number;
    dismissible?: boolean;
}
export interface ToasrtrItem {
    id: string;
    type: ToasrtrType;
    title?: string;
    message: string;
    dismissible: boolean;
    durationMs: number;
}
export interface ToasrtrConfig {
    maxVisible: number;
    defaultDurationMs: number;
    dismissibleByDefault: boolean;
    newestOnTop: boolean;
}
export declare const DEFAULT_TOASRTR_CONFIG: ToasrtrConfig;
//# sourceMappingURL=toasrtr.models.d.ts.map