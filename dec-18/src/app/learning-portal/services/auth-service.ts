import { Service, signal } from '@angular/core';

@Service({})
export class AuthService {

  isLoggedIn = signal(false);
  
  login(username: string, password: string): boolean {
    console.log("Verifying login credentials in service")
    if (username === 'admin' && password === '1234') {

      this.isLoggedIn.set(true);

      return true;
    }

    return false;
  }

  logout() {
    this.isLoggedIn.set(false);
  }

}
