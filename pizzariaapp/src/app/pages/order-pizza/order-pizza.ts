import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { PizzaService } from '../../services/pizza';

import { CartService } from '../../services/cart';

import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-order-pizza',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './order-pizza.html',
  styleUrl: './order-pizza.css'
  
})
export class OrderPizza implements OnInit {

  pizzas: any[] = [];

  loading = true;

  errorMessage = '';

  constructor(
    private pizzaService: PizzaService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {

    this.loadPizzas();
  }

  loadPizzas() {

    this.pizzaService.getPizzas()
      .subscribe({

        next: (data: any) => {

          console.log('Pizza API Response:', data);

          this.pizzas = data.pizzas || data;

          this.loading = false;
        },

        error: (error) => {

          console.log(error);

          this.errorMessage = 'Failed To Load Pizzas';

          this.loading = false;
        }
      });
  }

  addPizzaToCart(pizza: any) {

    const cartData = {

      name: pizza.name,

      quantity: 1,

      price: Number(pizza.price),

      ingredients: pizza.topping
    };

    this.cartService
      .addToCart(cartData)
      .subscribe(() => {

        alert('Pizza Added To Cart');
      });
  }
}