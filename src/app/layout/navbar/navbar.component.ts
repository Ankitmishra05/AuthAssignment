import { Component } from '@angular/core';
import { CartService } from 'src/app/Service/cart.store';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {

  constructor(public cartstore:CartService){}

}
