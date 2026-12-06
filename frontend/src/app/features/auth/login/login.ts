import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class Login {

  errorMessage = '';

  loginForm = new FormGroup({

    email: new FormControl(''),

    password: new FormControl('')

  });


  constructor(
    private auth: AuthService,
    private router: Router
  ) {}


  submit(): void {

    const email = this.loginForm.value.email!;
    const password = this.loginForm.value.password!;

    this.errorMessage = '';

    this.auth.login(email, password)
      .subscribe({

        next: (users: any[]) => {

          if (users.length > 0) {

            this.auth.saveUser(users[0]);

            this.router.navigate(['/dashboard']);

          } else {

            this.errorMessage = 'Incorrect email or password';

          }

        },

        error: (error) => {

          console.error('Login error:', error);

          this.errorMessage = 'Something went wrong. Try again.';

        }

      });

  }

}