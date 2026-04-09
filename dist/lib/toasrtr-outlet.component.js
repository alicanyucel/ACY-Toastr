var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ToasrtrService } from './toasrtr.service.js';
let ToasrtrOutletComponent = class ToasrtrOutletComponent {
    constructor() {
        this.service = inject(ToasrtrService);
    }
    typeLabel(toast) {
        return toast.type;
    }
};
ToasrtrOutletComponent = __decorate([
    Component({
        selector: 'toasrtr-outlet',
        standalone: true,
        template: `
    <section class="toasrtr-stack" aria-live="polite" aria-atomic="true">
      @for (toast of service.toasts(); track toast.id) {
        <article class="toasrtr-toast" [attr.data-type]="toast.type" role="status">
          <div class="toasrtr-main">
            @if (toast.title) {
              <strong class="toasrtr-title">{{ toast.title }}</strong>
            }
            <p class="toasrtr-message">{{ toast.message }}</p>
          </div>

          @if (toast.dismissible) {
            <button
              class="toasrtr-close"
              type="button"
              (click)="service.dismiss(toast.id)"
              [attr.aria-label]="'Dismiss ' + typeLabel(toast) + ' notification'"
            >
              &times;
            </button>
          }
        </article>
      }
    </section>
  `,
        styles: [
            `
      .toasrtr-stack {
        position: fixed;
        z-index: 10000;
        top: 1rem;
        right: 1rem;
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        width: min(92vw, 360px);
      }

      .toasrtr-toast {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 0.75rem;
        border-radius: 0.9rem;
        border: 1px solid transparent;
        padding: 0.8rem 0.9rem;
        box-shadow: 0 8px 28px rgba(11, 15, 25, 0.15);
        animation: toasrtr-slide 180ms ease-out;
        background: #ffffff;
      }

      .toasrtr-toast[data-type='success'] {
        border-color: #1f9d55;
      }

      .toasrtr-toast[data-type='error'] {
        border-color: #d94141;
      }

      .toasrtr-toast[data-type='warning'] {
        border-color: #c4811a;
      }

      .toasrtr-toast[data-type='info'] {
        border-color: #1f6feb;
      }

      .toasrtr-main {
        display: grid;
        gap: 0.25rem;
      }

      .toasrtr-title {
        font-size: 0.95rem;
        line-height: 1.2;
      }

      .toasrtr-message {
        margin: 0;
        font-size: 0.9rem;
        line-height: 1.3;
      }

      .toasrtr-close {
        border: 0;
        background: transparent;
        cursor: pointer;
        font-size: 1.05rem;
        line-height: 1;
        color: inherit;
        opacity: 0.7;
      }

      .toasrtr-close:hover {
        opacity: 1;
      }

      @keyframes toasrtr-slide {
        from {
          transform: translateY(-10px);
          opacity: 0;
        }

        to {
          transform: translateY(0);
          opacity: 1;
        }
      }

      @media (max-width: 640px) {
        .toasrtr-stack {
          top: 0.75rem;
          right: 0.75rem;
          left: 0.75rem;
          width: auto;
        }
      }
    `
        ],
        changeDetection: ChangeDetectionStrategy.OnPush
    })
], ToasrtrOutletComponent);
export { ToasrtrOutletComponent };
//# sourceMappingURL=toasrtr-outlet.component.js.map