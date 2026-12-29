import { Routes } from '@angular/router';
import { Products } from '../products/products';
import { ProductDetails } from '../product-details/product-details';

export const routes: Routes = [
    {path:'products', component:Products},
    {path: 'products/:id', component: ProductDetails}
];
