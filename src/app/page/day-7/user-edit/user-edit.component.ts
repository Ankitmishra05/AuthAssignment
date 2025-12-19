import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from 'src/app/Service/day-7/user.service';

@Component({
  selector: 'app-user-edit',
  templateUrl: './user-edit.component.html',
  styleUrls: ['./user-edit.component.css']
})
export class UserEditComponent implements OnInit {

  userForm!: FormGroup;
  id!: string;

  constructor(
    private route: ActivatedRoute,
    private userservice: UserService,
    private router: Router
  ) {}

  ngOnInit(): void {


    this.id = this.route.snapshot.paramMap.get('id')!;
    console.log('Edit ID:', this.id);


    this.userForm = new FormGroup({
      Fname: new FormControl('', Validators.required),
      Lname: new FormControl('', Validators.required),
      Age: new FormControl('', Validators.required),
      Email: new FormControl('', [Validators.required, Validators.email])
    });


    this.userservice.getUserById(this.id).subscribe({
      next: (data: any) => {
        this.userForm.patchValue({
          Fname: data.Fname,
          Lname: data.Lname,
          Age: data.Age,
          Email: data.Email
        });
      },
      error: err => console.log(err)
    });
  }


  updateUser() {
    if (this.userForm.valid) {
      this.userservice.updateUser(this.id, this.userForm.value).subscribe({
        next: () => {
          alert('User updated successfully');
          this.router.navigate(['/user']);
        },
        error: err => console.log(err)
      });
    }
  }
}
