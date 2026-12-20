// import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
// import {EmployeeForm} from './employee-form/employee-form';
// @Component({
//   imports: [RouterOutlet, EmployeeForm],
//   selector: 'app-root',
//   styleUrl: './app.css',
//   templateUrl: './app.html',
// })
// export class App {
// }




// import { Component } from '@angular/core';
// @Component({
//   selector: 'app-root',
//   styleUrl: './app.css',
//   templateUrl: './app.html',
// })
// export class App{
//     students = [ { name: 'Rahul', marks: 85 }, { name: 'Priya', marks: 72 }, { name: 'David', marks: 45 }, { name: 'Sneha', marks: 30 }, { name: 'Arjun', marks: 95 }];

//   products = [
//  { id: 101, name: 'Laptop', stock: 10 },
//  { id: 102, name: 'Mouse', stock: 0 },
//  { id: 103, name: 'Keyboard', stock: 3 },
//  { id: 104, name: 'Monitor', stock: 15 }
// ];

//   day = 1;

//   show = false;
//   toggleShow(){
//     this.show = !this.show;
//   }
//   cities = ['Hyderabad', 'Mumbai', 'Delhi', 'Pune', 'Chennai'];
//   clearCities(){
//     this.cities = [];
//   }
//   deleteCity(index:number){
//     this.cities = this.cities.filter((_, i)=>i!==index);
//   }
// }






import {Component} from '@angular/core'
import { ReactiveEmployee } from './employee-rf/employee-rf'
// import {CustomerManagement} from './customer-management/customer-management'
// import {PurchaseOrder} from './purchase-order/purchase-order'
// import {EmployeeWorkExperience} from './employee-work-experience/employee-work-experience'
// import {AccountRegistration} from './account-reg/account-reg'
// import {RxjsDemo} from './rxjs-demo/rxjs-demo'
// import {CountdownTimer} from './countdownTimer'
// import {CricketScore} from './cricketScore';
@Component({
    selector: 'app-root',
    styleUrl: './app.css',
    templateUrl: './app.html',
    imports: [ReactiveEmployee], //ReactiveEmployee,CustomerManagement,PurchaseOrder, EmployeeWorkExperience, AccountRegistration, CricketScore, CountdownTimer, RxjsDemo
    standalone: true
})
export class App{
}





// import { Component, signal } from '@angular/core';
// import { Products } from './cart-demo/products/products';
// import { Cart } from './cart-demo/cart/cart';

// @Component({
//   selector: 'app-root',
//   imports: [Products, Cart],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App {
//   showCart = signal(true);
//   toggleCart() {
//     this.showCart.update(value => !value);
//   }

// }