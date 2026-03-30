import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

const API = '/api/admin';

@Injectable({ providedIn: 'root' })
export class AdminService {
  private http = inject(HttpClient);

  getMostFavorited() {
    return this.http.get<any[]>(`${API}/rankings/favorited`);
  }

  getMostWatched() {
    return this.http.get<any[]>(`${API}/rankings/watched`);
  }

  getUsers() {
    return this.http.get<any[]>(`${API}/users`);
  }

  getUserDetail(id: string) {
    return this.http.get<any>(`${API}/users/${id}`);
  }
}
