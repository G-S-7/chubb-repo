import {Component, inject} from '@angular/core';
import {Cart} from '../services/cart';
import { RouterLink } from '@angular/router';
@Component({
    selector: 'app-cart',
    templateUrl: './cart.html',
    styleUrl: './cart.css',
    imports:[RouterLink]
})
export class CartComponent{
    cartService = inject(Cart);
    items = this.cartService.getCartItems();
    total = this.cartService.getTotal();
    addToCart(index: number){
        this.cartService.increaseQuantity(index);
        this.items = this.cartService.getCartItems();
        this.total = this.cartService.getTotal();
    }
    decreaseQuantity(index: number){
        this.cartService.decreaseQuantity(index);
        this.items = this.cartService.getCartItems();
        this.total = this.cartService.getTotal();
    }
    removeFromCart(index: number){
        this.cartService.removeFromCart(index);
        this.items = this.cartService.getCartItems();
        this.total = this.cartService.getTotal();
    }
}