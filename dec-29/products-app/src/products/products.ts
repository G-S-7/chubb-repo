import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductService, Product } from '../services/product-service';
import { RouterLink } from '@angular/router';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products implements OnInit{
  productService = inject(ProductService);
  products = signal<Product[]>([]);
  fb = inject(FormBuilder);
  add = signal(false);
  productForm = this.fb.nonNullable.group({
    title: ['', Validators.required],
    description: ['', Validators.required],
    category: ['', Validators.required],
    price:[0, [Validators.required, Validators.min(1)]],
    stock: [0, [Validators.required, Validators.min(0)]],
    thumbnail: ['', Validators.required]
  });
  ngOnInit(): void {
    this.loadProducts();
  }
  loadProducts(){
    this.productService.getProducts().subscribe({
      next: (data)=>{
        this.products.set(data);
      },
      error: err=>{
        console.log(err);
      }
    });
  }
  addProduct() {
  if (this.productForm.invalid) {
    this.productForm.markAllAsTouched();
    return;
  }

  const product = this.productForm.getRawValue();

  this.productService.addProduct(product).subscribe({
    next: (response) => {
      console.log('Product added:', response);
      alert('Product added successfully!');

      // Refresh product list
      this.loadProducts();

      // Clear form
      this.productForm.reset({
        title: '',
        description: '',
        category: '',
        price: 0,
        stock: 0,
        thumbnail: ''
      });
      this.add.set(false);
    },

    error: (err) => {
      console.error('Error adding product:', err);
      alert('Failed to add product');
    }
  });
}
}
