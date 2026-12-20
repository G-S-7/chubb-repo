import { Service, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap, switchMap } from 'rxjs';
import { catchError, throwError } from 'rxjs';
interface LoginResponse {
    accessToken: string;
}
interface UserProfile {
    username: string;
    firstName: string;
    role: string;
}
@Service()
export class AuthService {
    http = inject(HttpClient);
    token = signal(localStorage.getItem('accessToken') ?? '');
    username = signal(localStorage.getItem('username') ?? '');
    role = signal(localStorage.getItem('role') ?? '');
    isLoggedIn = computed(() => this.token() !== '');
    login(username: string, password: string) {
        return this.http.post<LoginResponse>('https://dummyjson.com/auth/login', { username, password })
            .pipe(
                tap(response => {
                    localStorage.setItem('accessToken', response.accessToken);
                    this.token.set(response.accessToken);
                }),
                switchMap(() =>
                    this.http.get<UserProfile>(
                        'https://dummyjson.com/auth/me'
                    )
                ),
                tap(user => {
                    this.username.set(user.username);
                    this.role.set(user.role);
                    localStorage.setItem('username', user.username);
                    localStorage.setItem('role', user.role);
                }),
                catchError(error => {
                    this.logout();
                    return throwError(() => error);
                })

            )
    }
    logout() {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('username');
        localStorage.removeItem('role');
        this.token.set('');
        this.username.set('');
        this.role.set('');
    }
}
