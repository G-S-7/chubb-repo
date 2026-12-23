import { Component,  inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
@Component({
  imports: [],
  selector: 'app-view-product',
  styleUrl: './view-product.css',
  templateUrl: './view-product.html',
})
export class ViewProduct {
  activatedRoute = inject(ActivatedRoute);
  router = inject(Router); // Dep Injection
  products = [
    {id:101,name:'Laptop',price:55000,stock:10,thumbnail:'💻'},
    {id:102,name:'Smartphone',price:25000,stock:3,thumbnail:'📱'},
    {id:103,name:'Keyboard',price:1500,stock:0,thumbnail:'⌨️'},
    {id:104,name:'Monitor',price:12000,stock:7,thumbnail:'🖥️'},
    {id:105,name:'Mouse',price:800,stock:2,thumbnail:'🖱️'}
  ];

  productId = this.activatedRoute.snapshot.paramMap.get('id');
  product:any;
  ngOnInit() {
    this.product = this.products.find(
      p => p.id === Number(this.productId)
    );
  }
  goBack() {
    this.router.navigate(['/']);
  }

}
