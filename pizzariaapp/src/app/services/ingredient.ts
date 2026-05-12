import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class IngredientService {

  api = 'http://localhost:5000/api/ingredients';

  constructor(private http: HttpClient) {}

  getIngredients() {

    return this.http.get(this.api);
  }
}