import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { CartService } from '../../services/cart';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart implements OnInit {

  cartItems: any[] = [];

  grandTotal = 0;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {

    this.loadCart();
  }

  loadCart() {

    this.cartService
      .getCartItems()
      .subscribe((data: any) => {

        this.cartItems = data;

        this.calculateTotal();
      });
  }

  calculateTotal() {

    this.grandTotal = 0;

    this.cartItems.forEach(item => {

      this.grandTotal +=
        item.price * item.quantity;
    });
  }

  increaseQuantity(item: any) {

    item.quantity++;

    this.cartService
      .updateQuantity(item._id, item.quantity)
      .subscribe(() => {

        this.calculateTotal();
      });
  }

  decreaseQuantity(item: any) {

    if(item.quantity > 1){

      item.quantity--;

      this.cartService
        .updateQuantity(item._id, item.quantity)
        .subscribe(() => {

          this.calculateTotal();
        });
    }
  }

  deleteItem(id: string) {

    this.cartService
      .deleteItem(id)
      .subscribe(() => {

        this.loadCart();
      });
  }
}