import { Routes } from '@angular/router';
import { ViewProduct } from '../view-product/view-product';
import { ProductList } from './product-list';
export const routes: Routes = [
    
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: ProductList },
    { path: 'view-product/:id', component: ViewProduct },
  { path: 'view-product', component: ViewProduct }
];
