import { InjectionToken } from '@angular/core';
import { DEFAULT_TOASRTR_CONFIG } from './toasrtr.models.js';
export const TOASRTR_CONFIG = new InjectionToken('TOASRTR_CONFIG', {
    factory: () => DEFAULT_TOASRTR_CONFIG
});
//# sourceMappingURL=toasrtr.token.js.map