import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-day-8',
    standalone: true,
     imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './day-8.component.html',
  styleUrls: ['./day-8.component.css']
})
export class Day8Component {


    loginForm = new FormGroup({
    username: new FormControl('',Validators.required),
    password:new FormControl('',Validators.required),
  });

  onsubmit(){
  if(this.loginForm.valid){
    console.log(this.loginForm.value)
  }else{
    this.loginForm.markAllAsTouched
  }
}

}
