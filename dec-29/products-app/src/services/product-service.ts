import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
export interface Product{
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    stock: number;
    thumbnail: string;
}
@Service()
export class ProductService {
    http = inject(HttpClient);
    apiUrl = "http://localhost:5165/api/products";
    getProducts(){
        return this.http.get<Product[]>(this.apiUrl);
    }
    getProductById(id: number){
        return this.http.get<Product>(`${this.apiUrl}/${id}`);
    }
    addProduct(product: Omit<Product, 'id'>){
        return this.http.post(this.apiUrl, product);
    }
    updateProduct(id:number, product: Omit<Product, 'id'>){
        return this.http.put(`${this.apiUrl}/${id}`, {id, ...product});
    }
    deleteProduct(id:number){
        return this.http.delete(`${this.apiUrl}/${id}`);
    }
}
