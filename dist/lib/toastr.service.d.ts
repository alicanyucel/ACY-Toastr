import { ToastrItem, ToastrOptions, ToastrType } from './toastr.models.js';
export declare class ToastrService {
    private readonly config;
    private readonly toastsSignal;
    private readonly activeTimers;
    readonly toasts: import("@angular/core").Signal<ToastrItem[]>;
    success(message: string, title?: string, options?: ToastrOptions): string;
    error(message: string, title?: string, options?: ToastrOptions): string;
    warning(message: string, title?: string, options?: ToastrOptions): string;
    info(message: string, title?: string, options?: ToastrOptions): string;
    show(type: ToastrType, message: string, title?: string, options?: ToastrOptions): string;
    dismiss(id: string): void;
    clearAll(): void;
    private startDismissTimer;
    private createId;
}
//# sourceMappingURL=toastr.service.d.ts.map