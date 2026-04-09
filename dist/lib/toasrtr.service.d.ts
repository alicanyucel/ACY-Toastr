import { ToasrtrItem, ToasrtrOptions, ToasrtrType } from './toasrtr.models.js';
export declare class ToasrtrService {
    private readonly config;
    private readonly toastsSignal;
    private readonly activeTimers;
    readonly toasts: import("@angular/core").Signal<ToasrtrItem[]>;
    success(message: string, title?: string, options?: ToasrtrOptions): string;
    error(message: string, title?: string, options?: ToasrtrOptions): string;
    warning(message: string, title?: string, options?: ToasrtrOptions): string;
    info(message: string, title?: string, options?: ToasrtrOptions): string;
    show(type: ToasrtrType, message: string, title?: string, options?: ToasrtrOptions): string;
    dismiss(id: string): void;
    clearAll(): void;
    private startDismissTimer;
    private createId;
}
//# sourceMappingURL=toasrtr.service.d.ts.map