var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { inject, Injectable, signal } from '@angular/core';
import { TOASRTR_CONFIG } from './toasrtr.token.js';
let ToasrtrService = class ToasrtrService {
    constructor() {
        this.config = inject(TOASRTR_CONFIG);
        this.toastsSignal = signal([]);
        this.activeTimers = new Map();
        this.toasts = this.toastsSignal.asReadonly();
    }
    success(message, title, options) {
        return this.show('success', message, title, options);
    }
    error(message, title, options) {
        return this.show('error', message, title, options);
    }
    warning(message, title, options) {
        return this.show('warning', message, title, options);
    }
    info(message, title, options) {
        return this.show('info', message, title, options);
    }
    show(type, message, title, options = {}) {
        const id = this.createId();
        const dismissible = options.dismissible ?? this.config.dismissibleByDefault;
        const durationMs = options.durationMs ?? this.config.defaultDurationMs;
        const toast = {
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
    dismiss(id) {
        const timer = this.activeTimers.get(id);
        if (timer) {
            clearTimeout(timer);
            this.activeTimers.delete(id);
        }
        this.toastsSignal.update((current) => current.filter((toast) => toast.id !== id));
    }
    clearAll() {
        this.activeTimers.forEach((timer) => clearTimeout(timer));
        this.activeTimers.clear();
        this.toastsSignal.set([]);
    }
    startDismissTimer(id, durationMs) {
        const timer = setTimeout(() => {
            this.dismiss(id);
        }, durationMs);
        this.activeTimers.set(id, timer);
    }
    createId() {
        if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
            return crypto.randomUUID();
        }
        return `${Date.now()}-${Math.floor(Math.random() * 1_000_000)}`;
    }
};
ToasrtrService = __decorate([
    Injectable({ providedIn: 'root' })
], ToasrtrService);
export { ToasrtrService };
//# sourceMappingURL=toasrtr.service.js.map