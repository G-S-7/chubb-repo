import { CanActivateFn, Router} from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from './services/auth-service';
export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  console.log("In auth guard");
  console.log('Authentication: ', auth.isLoggedIn());
  if(auth.isLoggedIn()){
    return true;
  }
  return router.createUrlTree(['/login']);
};
