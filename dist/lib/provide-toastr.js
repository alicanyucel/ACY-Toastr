import { makeEnvironmentProviders } from '@angular/core';
import { DEFAULT_TOASTR_CONFIG } from './toastr.models.js';
import { TOASTR_CONFIG } from './toastr.token.js';
export function provideToastr(config = {}) {
    return makeEnvironmentProviders([
        {
            provide: TOASTR_CONFIG,
            useValue: {
                ...DEFAULT_TOASTR_CONFIG,
                ...config
            }
        }
    ]);
}
//# sourceMappingURL=provide-toastr.js.map