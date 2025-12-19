import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-day-6',
  templateUrl: './day-6.component.html',
  styleUrls: ['./day-6.component.css']
})
export class Day6Component  {


  MyForm = new FormGroup({
    Fullname:new FormControl("",Validators.required),
    Pnumber:new FormControl("",Validators.required),
    Email:new FormControl("",Validators.required),
    Houseno:new FormControl("",Validators.required),
    Area:new FormControl("",Validators.required),
    City:new FormControl("",Validators.required),
    PinCode:new FormControl("",Validators.required),
    state:new FormControl("",Validators.required),
  });

  submitform(){
   if(this.MyForm.valid){
    console.log(this.MyForm.value)
   }else{
    this.MyForm.markAllAsTouched()
   }
  }


}
