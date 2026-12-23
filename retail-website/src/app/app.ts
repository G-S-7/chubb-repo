import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import {FormsModule} from '@angular/forms';
import { Cart } from './services/cart';
@Component({
  imports: [RouterOutlet, RouterLink, FormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  cartService = inject(Cart);
  searchInput: string = "";
  router = inject(Router);
  search() {
  this.router.navigate(
    ['/products'],
    {
      queryParams: {
        search: this.searchInput
      }
    }
  );
}
}
