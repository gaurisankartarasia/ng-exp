import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

const API_URL = 'http://localhost:5000/auth/';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  constructor(private http: HttpClient) {}

  login(credentials: any): Observable<any> {
    return this.http.post(API_URL + 'login', credentials).pipe(
      tap((response: any) => {
        // Save token to localStorage on successful login
        localStorage.setItem('accessToken', response.accessToken);
        alert('login success');
      }),
    );
  }

  getToken(): string | null {
    return localStorage.getItem('accessToken');
  }

  isLoggedIn(): boolean {
    // A more robust check would involve decoding the token to check its expiration
    return !!this.getToken();
  }

  logout(): void {
    localStorage.removeItem('accessToken');
  }
}
