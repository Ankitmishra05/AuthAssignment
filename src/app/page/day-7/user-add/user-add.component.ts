import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from 'src/app/Service/day-7/user.service';

@Component({
  selector: 'app-user-add',
  templateUrl: './user-add.component.html',
  styleUrls: ['./user-add.component.css']
})
export class UserAddComponent {


  constructor (private userservice:UserService,private router:Router){}

userForm = new FormGroup({

  Fname:new FormControl('',Validators.required),
  Lname:new FormControl('',Validators.required),
  Age:new FormControl('',Validators.required),
  Email:new FormControl('',Validators.required)
});

adduser(userdata:any){
 this.userservice.addusers(userdata).subscribe({
  next:(data:any)=>{
     console.log(data)
     this.router.navigate(['/user']);
  },
  error:(err:any)=>{
    console.log(err)
  }
 })
}

}
