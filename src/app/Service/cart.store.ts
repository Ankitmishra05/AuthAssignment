import { computed, Injectable, signal } from '@angular/core';

export interface CartItam {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

@Injectable({
  providedIn: 'root',
})
export class CartService {
  constructor() {}

  private _cartitam = signal<CartItam[]>([]);

  cartitam = this._cartitam.asReadonly();

  totalitam = computed(()=>
    this.cartitam().reduce((sum,item)=>sum+item.quantity,0)
  );

  totalprice = computed(()=>
    this.cartitam().reduce((sum,itam)=>sum+itam.price*itam.quantity,0)
  );


 addToCart(product: Omit<CartItam, 'quantity'>) {
    this._cartitam.update((items) => {

      for (let item of items) {
        if (item.id === product.id) {
          item.quantity++;
          return [...items];
        }
      }

      return [...items, { ...product, quantity: 1 }];
    });
  }

increaseQty(id: number) {
    this._cartitam.update((items) =>
      items.map((i) => (i.id === id ? { ...i, quantity: i.quantity + 1 } : i))
    );
  }

  decreaseQty(id: number) {
    this._cartitam.update((items) =>
      items
        .map((i) => (i.id === id ? { ...i, quantity: i.quantity - 1 } : i))
        .filter((i) => i.quantity > 0)
    );
  }

  removeItem(id: number) {
    this._cartitam.update((items) => items.filter((i) => i.id !== id));
  }

  clearCart() {
    this._cartitam.set([]);
  }

}
