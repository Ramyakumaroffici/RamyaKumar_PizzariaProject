
import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { ActivatedRoute } from '@angular/router';

import { IngredientService } from '../../services/ingredient';

import { PizzaService } from '../../services/pizza';

import { CartService } from '../../services/cart';

@Component({
  selector: 'app-build-pizza',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './build-pizza.html',
  styleUrl: './build-pizza.css'
})

export class BuildPizza implements OnInit {

  pizza: any;

  ingredients: any[] = [];

  selectedIngredients: any[] = [];

  basePrice = 0;

  totalPrice = 0;

  constructor(

    private route: ActivatedRoute,

    private ingredientService: IngredientService,

    private pizzaService: PizzaService,

    private cartService: CartService

  ) {}

  ngOnInit(): void {

    const pizzaId =
      this.route.snapshot.paramMap.get('id');

    this.loadPizza(pizzaId);

    this.loadIngredients();
  }

  loadPizza(id: any) {

    this.pizzaService
      .getPizzas()
      .subscribe((data: any) => {

        const pizzas = data;

        this.pizza =
          pizzas.find((p: any) => p.id == id);

        this.basePrice =
          Number(this.pizza.price);

        this.totalPrice =
          Number(this.pizza.price);
      });
  }

  loadIngredients() {

    this.ingredientService
      .getIngredients()
      .subscribe((data: any) => {

        this.ingredients = data;
      });
  }

  onIngredientChange(
    event: any,
    ingredient: any
  ) {

    if(event.target.checked){

      this.totalPrice +=
        Number(ingredient.price);

      this.selectedIngredients.push(
        ingredient
      );

    } else {

      this.totalPrice -=
        Number(ingredient.price);

      this.selectedIngredients =
        this.selectedIngredients.filter(
          item =>
            item.tname !== ingredient.tname
        );
    }
  }

  addToCart() {

    const cartData = {

      pizzaId: this.pizza.id,

      name: this.pizza.name,

      image: this.pizza.image,

      basePrice: this.basePrice,

      toppings: this.selectedIngredients,

      price: this.totalPrice,

      quantity: 1
    };

    this.cartService
      .addToCart(cartData)
      .subscribe(() => {

        alert('Pizza Added To Cart');
      });
  }
}