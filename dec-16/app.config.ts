// import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
// import { provideRouter } from '@angular/router';
// import { routes } from './app.routes';

// export const appConfig: ApplicationConfig = {
//   providers: [
//     provideBrowserGlobalErrorListeners(),
//     provideRouter(routes)
//   ]
// };


// import { ApplicationConfig } from '@angular/core';
// import { provideHttpClient } from '@angular/common/http';

// export const appConfig: ApplicationConfig = {
//   providers: [
//     provideHttpClient()
//   ]
// };

import { ApplicationConfig } from '@angular/core';
import {
  provideHttpClient,
  withInterceptors
} from '@angular/common/http';
import { loggingInterceptor } from './logging-interceptor';
import { headerInterceptor } from './header-interceptor';
import { errorInterceptor } from './error-interceptor';
import { timingInterceptor } from './performance-monitor/timing-interceptor';
export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(
      // withInterceptors([headerInterceptor, errorInterceptor, loggingInterceptor])
      withInterceptors([timingInterceptor])
    )
  ]
};
