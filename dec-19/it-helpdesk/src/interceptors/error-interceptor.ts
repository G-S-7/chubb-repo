import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth-service';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {

  const auth = inject(AuthService);
  const router = inject(Router);

  return next(req).pipe(

    catchError(error => {

      if (
        error.status === 400 &&
        req.url === 'https://dummyjson.com/auth/login'
      ) {
        console.log('Invalid username or password');
      }

      if (
        error.status === 401 &&
        req.url === 'https://dummyjson.com/auth/me'
      ) {
        console.log('Unauthorized access');

        auth.logout();

        router.navigate(['/login']);
      }

      return throwError(() => error);

    })

  );
};