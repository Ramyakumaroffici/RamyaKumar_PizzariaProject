import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  api = 'http://localhost:5000/api/cart';

  constructor(private http: HttpClient) {}

  addToCart(data: any) {

    return this.http.post(this.api, data);
  }

  getCartItems() {

    return this.http.get(this.api);
  }

  updateQuantity(id: string, quantity: number) {

    return this.http.put(
      `${this.api}/${id}`,
      { quantity }
    );
  }

  deleteItem(id: string) {

    return this.http.delete(
      `${this.api}/${id}`
    );
  }
}