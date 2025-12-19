import { Component, OnInit } from '@angular/core';
import { ProductService } from 'src/app/Service/day-4/product.service';

@Component({
  selector: 'app-day-4',
  templateUrl: './day-4.component.html',
  styleUrls: ['./day-4.component.css']
})
export class Day4Component implements OnInit {
Products:any=[];

constructor(private productService:ProductService){}

ngOnInit(): void {
this.productService.getproduct().subscribe({
  next:(data)=>{
    this.Products= data;
  }
})

}


}
