import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '../Interfaces/User';

@Injectable({
  providedIn: 'root',
})

export class AuthService {
  private apiUrl = 'http://localhost:4000/auth';
  currentUser = signal<User | null>(null);

  constructor(private http: HttpClient) { }

  register(user: any) {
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

  logout() {
    localStorage.removeItem('token');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  getToken() {
    return localStorage.getItem('token');
  }

  setUser(user: any) {
    this.currentUser.set(user as User);
  }

  clearUser() {
    this.currentUser.set(null);
  }

  loadCurrentUser() {
    if (!localStorage.getItem('token')) {
      return;
    }

    this.http.get(`${this.apiUrl}/me`)
      .subscribe({
        next: (user) => {
          this.currentUser.set(user as User);
        },
        error: () => {
          this.logout();
        }
      });
  }
}
