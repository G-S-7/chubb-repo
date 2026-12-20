import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth-service';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  auth = inject(AuthService);
  router = inject(Router);
  errorMessage = signal('');
  loggedin = this.auth.isLoggedIn();
  login(username: string, password: string) {

    if (this.auth.login(username, password)) {
      console.log("Navigating to dashboard")
      this.router.navigate(['/dashboard']);
    } else {

      this.errorMessage.set('Invalid username or password');

    }

  }
  logout(){
    this.auth.logout();
  }

}