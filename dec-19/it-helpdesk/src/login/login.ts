import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth-service';
import {FormsModule} from '@angular/forms';
@Component({
  imports: [FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  auth = inject(AuthService);
  router = inject(Router);
  errorMessage = signal('');
  username:string = '';
  password:string = '';
  login(){
    this.errorMessage.set('');
    this.auth.login(this.username, this.password).subscribe({
      next: response=>{
        console.log('Login successful');
        this.router.navigate(['/dashboard']);
      },
      error: err=>{
        this.errorMessage.set('Login failed');
      }
    });
  }
}
