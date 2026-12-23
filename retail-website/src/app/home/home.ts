import { Component, inject} from '@angular/core';
import {Cart} from '../services/cart';
@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  cartService = inject(Cart);
  products = [
  {
    name: 'Wireless Earbuds',
    image: 'https://via.placeholder.com/200',
    price: 899,
    description: 'Bluetooth 5.3 earbuds with noise cancellation.'
  },
  {
    name: 'Smart LED Bulb',
    image: 'https://via.placeholder.com/200',
    price: 499,
    description: 'WiFi-enabled RGB smart bulb.'
  },
  {
    name: 'Power Bank 10000mAh',
    image: 'https://via.placeholder.com/200',
    price: 999,
    description: 'Fast charging portable power bank.'
  },
  {
    name: 'Floor Cleaning Mop',
    image: 'https://via.placeholder.com/200',
    price: 650,
    description: '360° rotating microfiber mop.'
  },
  {
    name: 'Storage Organizer',
    image: 'https://via.placeholder.com/200',
    price: 799,
    description: 'Multipurpose storage organizer.'
  },
  {
    name: 'Men\'s Casual Shirt',
    image: 'https://via.placeholder.com/200',
    price: 749,
    description: 'Comfortable cotton casual shirt.'
  },
  {
    name: 'Women\'s Handbag',
    image: 'https://via.placeholder.com/200',
    price: 899,
    description: 'Stylish handbag for everyday use.'
  },
  {
    name: 'Fitness Smartwatch',
    image: 'https://via.placeholder.com/200',
    price: 2499,
    description: 'Track steps, heart rate, and sleep.'
  },
  {
    name: 'Laptop Backpack',
    image: 'https://via.placeholder.com/200',
    price: 1199,
    description: 'Water-resistant backpack with laptop compartment.'
  },
  {
    name: 'Electric Kettle',
    image: 'https://via.placeholder.com/200',
    price: 1299,
    description: '1.5L stainless steel electric kettle.'
  }
];

trendingUnder999Products = [0, 1, 2];

bestSellers = [0, 2, 7, 8];

homeEssentials = [3, 4, 9];

fashionEssentials = [5, 6];
addToCart(product:any){
  this.cartService.addToCart(product);
}
}
