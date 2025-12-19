import { Component, OnInit } from '@angular/core';
import { UserService } from 'src/app/Service/day-7/user.service';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent implements OnInit {

  user:any[]=[];
  constructor(private userservice:UserService){}

ngOnInit(): void {
  this.userservice.getusers().subscribe({
    next:(data:any)=>{
      console.log(data);
      this.user=data;
    },
    error:(err)=>{
      console.log(err)
    }
  })
}

}
