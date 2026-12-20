import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { tap, finalize } from 'rxjs/operators';
export const timingInterceptor: HttpInterceptorFn = (req, next) => {
  const startTime = performance.now();
  let serverTimingHeader: string | null = null;

  const modifiedReq = req.clone({
    setHeaders: { 'X-Request-Start-Time': new Date().toISOString() }
  });

  return next(modifiedReq).pipe( //next - Passes the cloned request forward to the next interceptor in the chain or directly to the backend server,
    // and returns an RxJS Observable stream of HTTP events.
    // pipe - to chain multiple RxJS operators together in a sequential order.
    // so the data flows through each operator one by one before reaching .subscribe()
    tap({ // tap - to perform side effects without altering the data flowing through the stream. 
      next: (event) => {
        if (event instanceof HttpResponse) {
          serverTimingHeader = event.headers.get('X-Response-Time')
          console.log("X-Response-Time" + serverTimingHeader);
        }
      },
      error: () => {
        console.log('Some error occurred');
      }
    }),

    finalize(() => { //when complete/error/unsubscribe deliberately
      const endTime = performance.now();
      const elapsedTime = (endTime - startTime).toFixed(2);
      console.log(`[HTTP Timing] ${modifiedReq.method} ${modifiedReq.url} | Total Client Time: ${elapsedTime} ms`)
    })
    
  );
}