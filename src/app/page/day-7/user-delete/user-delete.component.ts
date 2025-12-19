import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from 'src/app/Service/day-7/user.service';

@Component({
  selector: 'app-user-delete',
  templateUrl: './user-delete.component.html',
  styleUrls: ['./user-delete.component.css'],
})
export class UserDeleteComponent {
  id!: string;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id')!;

    if (confirm('Are you sure you want to delete this user?')) {
      this.userService.deleteUser(this.id).subscribe({
        next: () => {
          alert('User deleted successfully');
          this.router.navigate(['/user']);
        },
        error: (err) => {
          console.log(err);
          alert('Delete failed');
        },
      });
    } else {
      this.router.navigate(['/user']);
    }
  }
}
