import { Component, inject } from '@angular/core';
import { Discount } from '../discount';
@Component({
  imports: [],
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class Product {
  price = 2000;
  discountService = inject(Discount);
  calculateFinalPrice(){
    let discountPercent = this.discountService.getDiscountPercentage();
    this.price = this.price*(1-discountPercent/100);
  }
}
