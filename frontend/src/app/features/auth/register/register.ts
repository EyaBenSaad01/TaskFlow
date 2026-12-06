import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    FormsModule
  ],
  templateUrl: './register.html',
  styleUrls: ['./register.scss']
})
export class Register {

  emailError = '';
  passwordError = '';

  user = {
    username: '',
    email: '',
    password: ''
  };


  constructor(
    private http: HttpClient,
    private router: Router
  ) {}



  register(){

    this.emailError = '';
    this.passwordError = '';

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (!emailPattern.test(this.user.email)) {

      this.emailError = 'Please enter a valid email address.';
      return;

    }


    if (this.user.password.length < 6) {

      this.passwordError = 'Password must be at least 6 characters long.';
      return;

    }



    this.http.post(
      'http://localhost:8080/api/users',
      this.user
    )
    .subscribe({

      next: (response)=>{

        console.log("User created:", response);

        alert("Account created");

        this.router.navigate(['/login']);

      },

      error:(error)=>{

        console.error("Register error:", error);

      }

    });

  }

}