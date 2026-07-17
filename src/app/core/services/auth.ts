import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';


@Injectable({
  providedIn: 'root'
})
export class Auth {

  private apiUrl = 'http://localhost:3000/users';


  constructor(private http: HttpClient) {}


  login(email: string, password: string) {

    return this.http.get<any[]>(
      `${this.apiUrl}?email=${email}&password=${password}`
    );

  }


  logout() {

    localStorage.removeItem('token');

  }


  isLoggedIn() {

    return !!localStorage.getItem('token');

  }

}