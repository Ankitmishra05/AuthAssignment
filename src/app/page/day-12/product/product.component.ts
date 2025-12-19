import { Component } from '@angular/core';
import { CartService } from 'src/app/Service/cart.store';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent {


  constructor(private carstore:CartService){}

  products = [
  { id: 1, name: 'Laptop', price: 55000, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8' },
  { id: 2, name: 'Smart Phone', price: 22000, image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9' },
  { id: 3, name: 'Headphones', price: 2500, image: 'https://images.unsplash.com/photo-1518443895471-8b1f5a0c4e6b' },
  { id: 4, name: 'Smart Watch', price: 4500, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3' },
  { id: 5, name: 'Keyboard', price: 1800, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3' },
  { id: 6, name: 'Mouse', price: 900, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3' },
  { id: 7, name: 'Gaming Chair', price: 12000, image: 'https://images.unsplash.com/photo-1598300056393-4aac492f4344' },
  { id: 8, name: 'Monitor', price: 15000, image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04' },
  { id: 9, name: 'Tablet', price: 18000, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3' },
  { id: 10, name: 'Bluetooth Speaker', price: 3200, image: 'https://images.unsplash.com/photo-1585386959984-a4155224a1a1' },

  { id: 11, name: 'DSLR Camera', price: 48000, image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32' },
  { id: 12, name: 'Tripod', price: 1500, image: 'https://images.unsplash.com/photo-1504215680853-026ed2a45def' },
  { id: 13, name: 'Power Bank', price: 2000, image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0' },
  { id: 14, name: 'Earbuds', price: 3500, image: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f37' },
  { id: 15, name: 'Printer', price: 9000, image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04' },
  { id: 16, name: 'Router', price: 2800, image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04' },
  { id: 17, name: 'External Hard Disk', price: 6500, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3' },
  { id: 18, name: 'USB Pen Drive', price: 800, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3' },
  { id: 19, name: 'Webcam', price: 2300, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3' },
  { id: 20, name: 'Microphone', price: 4200, image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04' },

  { id: 21, name: 'Gaming Console', price: 38000, image: 'https://images.unsplash.com/photo-1606813909027-0c1e5e8cba3d' },
  { id: 22, name: 'VR Headset', price: 27000, image: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620' },
  { id: 23, name: 'Graphics Card', price: 42000, image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d4' },
  { id: 24, name: 'CPU Processor', price: 30000, image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d4' },
  { id: 25, name: 'Motherboard', price: 14000, image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d4' },
  { id: 26, name: 'RAM 16GB', price: 6000, image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d4' },
  { id: 27, name: 'SSD 1TB', price: 8500, image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d4' },
  { id: 28, name: 'Cooling Fan', price: 1200, image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d4' },
  { id: 29, name: 'UPS', price: 7000, image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d4' },
  { id: 30, name: 'Projector', price: 26000, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e' }
];

add(product:any){
  this.carstore.addToCart(product)
}


}
