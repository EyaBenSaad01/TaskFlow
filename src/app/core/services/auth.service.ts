import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  logout() {
    localStorage.removeItem('token');
  }
  getCurrentUser() {
  return JSON.parse(localStorage.getItem('user') || 'null');
}

}