import {
  HttpInterceptorFn,
  HttpResponse
} from '@angular/common/http';

import { tap } from 'rxjs';

export const loggingInterceptor: HttpInterceptorFn = (req, next) => {
  console.log('Request URL:', req.url);
  console.log('Request Method:', req.method);
  return next(req).pipe(
    tap(event => {
      if (event instanceof HttpResponse) {
        console.log('Response Status:', event.status);
        console.log('Response Body:', event.body);
      }
    })
  );
};

// In Angular, HTTP interceptors act as middleware for all outgoing HttpClient requests and incoming responses, 
// while the RxJS tap operator lets you inspect those responses or trigger side effects without altering the data stream.