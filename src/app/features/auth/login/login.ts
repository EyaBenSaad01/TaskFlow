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

  console.log("Sending:", email, password);

  this.auth.login(email, password)
    .subscribe((users: any[]) => {

      console.log("Server response:", users);

      if (users.length > 0) {

        console.log("Login successful");

        localStorage.setItem(
          'token',
          'fake-jwt-token'
        );

        this.router.navigate(['/dashboard']);

      } else {

        console.log("Invalid credentials");

      }

    });

}


}