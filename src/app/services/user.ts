import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from '../Interfaces/User';

@Injectable({
  providedIn: 'root',
})

export class UserService {
  private apiUrl = 'http://localhost:4000/users';

  constructor(private http: HttpClient) { }

  getUsers() {
    return this.http.get(this.apiUrl);
  }

  createUser(user: User) {
    return this.http.post(this.apiUrl, user);
  }

  updateUser(id: number, user: User) {
    return this.http.put(`${this.apiUrl}/${id}`, user);
  }

  deleteUser(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
