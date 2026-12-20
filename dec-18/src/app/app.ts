// import { Component, inject } from '@angular/core';
// import { Router, RouterLink, RouterOutlet } from '@angular/router';
// import { Auth } from './auth';

// @Component({
//   selector: 'app-root',
//   imports: [RouterLink, RouterOutlet],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App {

//   auth = inject(Auth);
//   router = inject(Router);

//   logout() {

//     this.auth.logout();

//     this.router.navigate(['/login']);

//   }

// }

import { Component, inject, computed } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from './learning-portal/services/auth-service';
@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  router = inject(Router);
  auth = inject(AuthService);
  isLoggedIn = computed(()=>this.auth.isLoggedIn());
  logout(){
    this.auth.logout();
     this.router.navigate(['/']);
  }
}
