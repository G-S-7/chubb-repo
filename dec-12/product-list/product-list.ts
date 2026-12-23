import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
    selector: 'app-product-list',
    imports:[FormsModule, RouterOutlet, RouterLink],
    templateUrl: './product-list.html',
    styleUrl:'./product-list.css'
}) 
export class ProductList{
  showProducts = true;
    products = [
        {id: 101, name:'Laptop',price:55000, stock: 10, thumbnail:"💻"},
        { id: 102, name: 'Smartphone', price: 25000, stock: 3, thumbnail:"📱" },
        {id: 103, name:'Keyboard', price:1500, stock: 0, thumbnail:"⌨️"},
        {id: 104, name:'Monitor', price:12000, stock: 7, thumbnail:"🖥️"},
        {id:105, name: 'Mouse', price:800, stock: 2, thumbnail:"🖱️"}
    ];
    togglesShowProducts(){
      this.showProducts = !this.showProducts;
    }
}