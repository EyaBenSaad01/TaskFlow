import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { Component, OnInit } from '@angular/core';
@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.scss']
})
export class Navbar implements OnInit {
  username="";
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
    ngOnInit(){

    const user = this.authService.getCurrentUser();

    if(user){
      this.username = user.name;
    }

  }

}