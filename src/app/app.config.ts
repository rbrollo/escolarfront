import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { provideToastr } from 'ngx-toastr';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideAnimations(),
    provideHttpClient(),
    provideRouter(routes),
    provideToastr({
      positionClass: 'toast-top-right',
      toastClass: 'ngx-toastr adminlte-toast',
      closeButton: true,
      progressBar: true,
      preventDuplicates: true,
      newestOnTop: true,
      timeOut: 4000,
      extendedTimeOut: 1200
    })
  ]
};
