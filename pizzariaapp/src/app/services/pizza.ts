import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class PizzaService {

  api = 'http://localhost:5000/api/pizzas';

  constructor(private http: HttpClient) {}

  getPizzas() {

    return this.http.get(this.api);
  }
}