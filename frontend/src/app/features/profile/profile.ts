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
  styleUrls: ['./profile.scss']
})
export class Profile implements OnInit {


  user: any = null;

  private apiUrl = 'http://localhost:8080/api/users';



  constructor(
    private http: HttpClient
  ) {}



  ngOnInit(): void {

    this.user = JSON.parse(
      localStorage.getItem('user') || 'null'
    );


    console.log(
      "Profile user:",
      this.user
    );

  }



  updateProfile(): void {


    if (!this.user) {

      console.error(
        "No user found"
      );

      return;

    }



    console.log(
      "Updating user:",
      this.user
    );



    this.http.put(
      `${this.apiUrl}/${this.user.id}`,
      this.user
    )
    .subscribe({

      next: (updatedUser) => {


        localStorage.setItem(
          'user',
          JSON.stringify(updatedUser)
        );


        this.user = updatedUser;


        alert(
          "Profile updated"
        );


      },


      error: (error) => {

        console.error(
          "Error updating profile:",
          error
        );

      }

    });


  }


}