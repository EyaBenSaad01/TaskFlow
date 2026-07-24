import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

import { Project } from '../../../core/models/project';
@Component({
 selector: 'app-register',
 standalone: true,
 imports: [
   FormsModule
 ],
 templateUrl:'./register.html',
 styleUrl:'./register.scss'
})
export class Register {
projects: Project[] = [];

emailError = '';
passwordError = '';
  user = {
    name:'',
    email:'',
    password:''
  };


  constructor(
    private http: HttpClient,
    private router: Router,
  ) {}



  register(){
    this.emailError = '';
    this.passwordError = '';
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(this.user.email)) {
      this.emailError = 'Please enter a valid email address.';
      alert("wrongggg");
      return;
    }

    if (this.user.password.length < 6) {
      this.passwordError = 'Password must be at least 6 characters long.';
      return;
    }   
    this.http.post(
      'http://localhost:3000/users',
      this.user
    )
    .subscribe(()=>{


      alert("Account created");


      this.router.navigate(['/login']);


    });


  }


}