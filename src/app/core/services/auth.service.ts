import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:8080/api/users';


  constructor(
    private http: HttpClient
  ) {}


  // Login: check email and password in db.json
  login(
    email: string,
    password: string
  ): Observable<any[]> {

    return this.http.get<any[]>(
      `${this.apiUrl}?email=${email}&password=${password}`
    );

  }


  // Save logged-in user
  saveUser(user: any): void {

    localStorage.setItem(
      'user',
      JSON.stringify(user)
    );

    localStorage.setItem(
      'token',
      'fake-jwt-token'
    );

  }


  // Get current logged-in user
  getCurrentUser(): any {

    return JSON.parse(
      localStorage.getItem('user') || 'null'
    );

  }


  // Check authentication
  isLoggedIn(): boolean {

    return !!localStorage.getItem('token');

  }


  // Logout
  logout(): void {

    localStorage.removeItem('token');

    localStorage.removeItem('user');

  }

}