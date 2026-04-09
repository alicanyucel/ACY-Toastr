import { inject, Injectable, signal } from '@angular/core';
import { ToastrItem, ToastrOptions, ToastrType } from './toastr.models.js';
import { TOASTR_CONFIG } from './toastr.token.js';

@Injectable({ providedIn: 'root' })
export class ToastrService {
  private readonly config = inject(TOASTR_CONFIG);
  private readonly toastsSignal = signal<ToastrItem[]>([]);
  private readonly activeTimers = new Map<string, ReturnType<typeof setTimeout>>();

  readonly toasts = this.toastsSignal.asReadonly();

  success(message: string, title?: string, options?: ToastrOptions): string {
    return this.show('success', message, title, options);
  }

  error(message: string, title?: string, options?: ToastrOptions): string {
    return this.show('error', message, title, options);
  }

  warning(message: string, title?: string, options?: ToastrOptions): string {
    return this.show('warning', message, title, options);
  }

  info(message: string, title?: string, options?: ToastrOptions): string {
    return this.show('info', message, title, options);
  }

  show(type: ToastrType, message: string, title?: string, options: ToastrOptions = {}): string {
    const id = this.createId();
    const dismissible = options.dismissible ?? this.config.dismissibleByDefault;
    const durationMs = options.durationMs ?? this.config.defaultDurationMs;

    const toast: ToastrItem = {
      id,
      type,
      title,
      message,
      dismissible,
      durationMs
    };

    this.toastsSignal.update((current) => {
      const next = this.config.newestOnTop ? [toast, ...current] : [...current, toast];
      return next.slice(0, this.config.maxVisible);
    });

    if (durationMs > 0) {
      this.startDismissTimer(id, durationMs);
    }

    return id;
  }

  dismiss(id: string): void {
    const timer = this.activeTimers.get(id);
    if (timer) {
      clearTimeout(timer);
      this.activeTimers.delete(id);
    }

    this.toastsSignal.update((current) => current.filter((toast) => toast.id !== id));
  }

  clearAll(): void {
    this.activeTimers.forEach((timer) => clearTimeout(timer));
    this.activeTimers.clear();
    this.toastsSignal.set([]);
  }

  private startDismissTimer(id: string, durationMs: number): void {
    const timer = setTimeout(() => {
      this.dismiss(id);
    }, durationMs);

    this.activeTimers.set(id, timer);
  }

  private createId(): string {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }

    return `${Date.now()}-${Math.floor(Math.random() * 1_000_000)}`;
  }
}
