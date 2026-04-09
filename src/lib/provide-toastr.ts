import { makeEnvironmentProviders } from '@angular/core';
import { DEFAULT_TOASTR_CONFIG, ToastrConfig } from './toastr.models.js';
import { TOASTR_CONFIG } from './toastr.token.js';

export function provideToastr(config: Partial<ToastrConfig> = {}) {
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