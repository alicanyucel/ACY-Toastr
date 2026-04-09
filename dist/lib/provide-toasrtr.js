import { makeEnvironmentProviders } from '@angular/core';
import { DEFAULT_TOASRTR_CONFIG } from './toasrtr.models.js';
import { TOASRTR_CONFIG } from './toasrtr.token.js';
export function provideToasrtr(config = {}) {
    return makeEnvironmentProviders([
        {
            provide: TOASRTR_CONFIG,
            useValue: {
                ...DEFAULT_TOASRTR_CONFIG,
                ...config
            }
        }
    ]);
}
//# sourceMappingURL=provide-toasrtr.js.map