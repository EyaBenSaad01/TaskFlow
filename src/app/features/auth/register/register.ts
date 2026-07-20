import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
 selector: 'app-register',
 imports:[FormsModule],
 templateUrl:'./register.html',
 styleUrl:'./register.scss'
})
export class Register {


user = {
 name:'',
 email:'',
 password:''
};


constructor(private http:HttpClient){}


register(){

this.http.post(
'http://localhost:3000/users',
this.user
)
.subscribe(()=>{

alert("Account created");

});

}


}