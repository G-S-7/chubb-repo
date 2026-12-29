import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product, ProductService } from '../services/product-service';
import { FormBuilder, Validators, ReactiveFormsModule} from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-product-details',
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails implements OnInit{
  activatedRoute = inject(ActivatedRoute);
  productService = inject(ProductService);
  fb = inject(FormBuilder);
  router = inject(Router);

  id=0;
  product = signal<Product|null>(null);
  updateForm = this.fb.nonNullable.group({
    title: ['', Validators.required],
    description: ['', Validators.required],
    category: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(1)]],
    stock: [0, [Validators.required, Validators.min(0)]],
    thumbnail: ['', Validators.required]
  });

  ngOnInit(): void {

    this.id =Number(this.activatedRoute.snapshot.paramMap.get('id'));
    this.productService.getProductById(this.id).subscribe({
      next: (data)=>{
        this.product.set(data);
        this.updateForm.patchValue({
          title: data.title,
          description: data.description,
          category: data.category,
          price: data.price,
          stock: data.stock,
          thumbnail: data.thumbnail
        });
      },
      error: (err)=>{
        console.log(err);
      }
    });
  }
  update(){
    if (this.updateForm.invalid) {
      this.updateForm.markAllAsTouched();
      return;
    }
    const updatedProduct = this.updateForm.getRawValue();
    this.productService.updateProduct(this.id, updatedProduct).subscribe({
      next: ()=>{
        alert('Product updated successfully!')
      },
      error:(err)=>console.log(err)
    })
  }
  delete(){
    if (!confirm('Are you sure you want to delete this product?')) {
      return;
    }

    this.productService.deleteProduct(this.id).subscribe({
      next: () => {
        alert('Product deleted successfully!');
        this.router.navigate(['/products']);
      },
      error: (err) => console.error(err)
    });
  }
}
