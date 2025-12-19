import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  Products=[
    {
    id: 1,
    name: 'Laptop',
    price: 1200
  },
  {
    id: 2,
    name: 'Headphones',
    price: 199
  },
  {
    id: 3,
    name: 'Keyboard',
    price: 99
  }
  ]

  constructor() { }

  getproduct():Observable<any>{
    return of(this.Products)
  }

}
