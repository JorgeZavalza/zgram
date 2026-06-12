import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ProfileService {
  private apiUrl = 'http://localhost:4000/profile';

  constructor(private http: HttpClient) { }

  getProfile(username: string) {
    return this.http.get(`${this.apiUrl}/${username}`);
  }

  createUser(profile: any) {
    return this.http.post(this.apiUrl, profile);
  }

  updateProfile(id: number, profile: any) {
    return this.http.put(`${this.apiUrl}/${id}`, profile);
  }

  deleteProfile(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
