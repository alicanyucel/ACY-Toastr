import { InjectionToken } from '@angular/core';
import { DEFAULT_TOASTR_CONFIG, ToastrConfig } from './toastr.models.js';

export const TOASTR_CONFIG = new InjectionToken<ToastrConfig>('TOASTR_CONFIG', {
  factory: () => DEFAULT_TOASTR_CONFIG
});
