import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Country, State, User } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  baseUrl = 'https://localhost:7129/api';

  constructor(private http: HttpClient) { }

  getCountries(): Observable<Country[]> {
    return this.http.get<Country[]>(`${this.baseUrl}/Countries`);
  }

  getStates(countryId: number): Observable<State[]> {
    return this.http.get<State[]>(`${this.baseUrl}/States/${countryId}`);
  }

  createUser(formData: FormData) {
    return this.http.post(`${this.baseUrl}/Users`, formData, { responseType: 'text' });
  }

  updateUser(id: number, formData: FormData) {
    return this.http.put(`${this.baseUrl}/Users/${id}`, formData, { responseType: 'text' });
  }

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.baseUrl}/Users`);
  }

  deleteUser(id: number) {
    return this.http.delete(`${this.baseUrl}/Users/${id}`, { responseType: 'text' });
  }
}
