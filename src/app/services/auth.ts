import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '../Interfaces/User';

@Injectable({
  providedIn: 'root',
})

export class AuthService {
  private apiUrl = 'http://localhost:4000/auth';

  constructor(private http: HttpClient) { }

  register(user: User) {
    return this.http.post(
      `${this.apiUrl}/register`,
      user
    );
  }

  login(credentials: any) {
    return this.http.post(
      `${this.apiUrl}/login`,
      credentials
    );
  }

  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  getToken() {
    return localStorage.getItem('token');
  }

  getCurrentUser() {
    return this.http.get(
      `${this.apiUrl}/me`
    );
  }

  logout() {
    localStorage.removeItem('token');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}
