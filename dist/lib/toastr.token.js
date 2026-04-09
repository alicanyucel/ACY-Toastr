import { InjectionToken } from '@angular/core';
import { DEFAULT_TOASTR_CONFIG } from './toastr.models.js';
export const TOASTR_CONFIG = new InjectionToken('TOASTR_CONFIG', {
    factory: () => DEFAULT_TOASTR_CONFIG
});
//# sourceMappingURL=toastr.token.js.map