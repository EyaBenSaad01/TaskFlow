import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';


@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    FormsModule
  ],
  templateUrl: './profile.html',
  styleUrl: './profile.scss'
})
export class Profile implements OnInit {


  user:any = null;


  constructor(
    private http: HttpClient
  ) {}



  ngOnInit(): void {

    this.user = JSON.parse(
      localStorage.getItem('user') || 'null'
    );
console.log("Profile user:", this.user);
  }



  updateProfile(){


    this.http.put(
      `http://localhost:3000/users/${this.user.id}`,
      this.user
    )
    .subscribe(()=>{


      localStorage.setItem(
        'user',
        JSON.stringify(this.user)
      );

console.log("Updating user:", this.user);
      alert("Profile updated");


    });


  }


}