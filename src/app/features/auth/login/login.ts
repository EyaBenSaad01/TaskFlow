import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Auth } from '../../../core/services/auth';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {

  loginForm = new FormGroup({

    email: new FormControl(''),

    password: new FormControl('')

  });


  constructor(
    private auth: Auth,
    private router: Router
  ) {}


  submit() {

    const email = this.loginForm.value.email!;
    const password = this.loginForm.value.password!;


    this.auth.login(email, password)
      .subscribe((users: any[]) => {


        if (users.length > 0) {


          localStorage.setItem(
            'token',
            'fake-jwt-token'
          );


          localStorage.setItem(
            'user',
            JSON.stringify(users[0])
          );


          this.router.navigate(['/dashboard']);


        } else {

          // later replace with a UI error message

        }

      });

  }

}