import { Component } from '@angular/core';
import { ProductList } from './product-list/product-list';
@Component({
  imports: [ProductList],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
}


// import {Component, signal} from '@angular/core';
// // import {RouterOutlet} from '@angular/router';
// import {Employee} from './employee/employee';
// @Component({
//   imports: [ Employee],
//   selector: 'app-root',
//   templateUrl: './app.html',
//   styleUrls: ['./app.css']
// })
// export class App {
//   title = 'angular-app';
// }





// import { Component } from '@angular/core';
// import { Employee } from './employee/employee';

// @Component({
//   imports: [ Employee],
//   selector: 'app-root',
//   styleUrl: './app.css',
//   templateUrl: './app.html',
// })
// export class App {
//     name = 'Rahul Sharma';
//     salary = 85000;
//     department = 'IT';

//     updateSalary(newSalary: number) {
//       this.salary = newSalary;
//     }
// }





// import { Component } from '@angular/core';
// // import { Employee } from './employee/employee';
// // import {EmployeeList} from './employee-list/employee-list';
// import { ProductList } from './product-list/product-list';
// // import {RouterOutlet} from '@angular/router';
// @Component({
//   // imports: [ Employee, EmployeeList],
//   imports: [ProductList],
// //   imports: [RouterOutlet],
//   selector: 'app-root',
//   styleUrl: './app.css',
//   templateUrl: './app.html',
// })
// export class App {
//     // name = 'Arjun Kumar';
//     // total = 240;
//     // result = 'Pass';

//     // updateTotal(newTotal: number) {
//     //   this.total = newTotal;
//     //   this.result = (this.total >= 120)? 'Pass':'Fail';
//     // }
// }





// import { Component } from '@angular/core';
// // import {Users} from './http-demo/users/users';
// // import { PostManagement } from './post-management-task/post-management/post-management';
// import { UserSearch } from './debounce/user-search/user-search';
// @Component({
//   imports: [UserSearch ], //Users, PostManagement
//   selector: 'app-root',
//   styleUrl: './app.css',
//   templateUrl: './app.html',
// })
// export class App {
// }






// import { Component } from '@angular/core';

// import {
//   UpperCasePipe,
//   LowerCasePipe,
//   TitleCasePipe,
//   CurrencyPipe,
//   DatePipe,
//   DecimalPipe,
//   PercentPipe,
//   JsonPipe,
//   SlicePipe
// } from '@angular/common';

// @Component({
//   selector: 'app-root',
//   imports: [
//     UpperCasePipe,
//     LowerCasePipe,
//     TitleCasePipe,
//     CurrencyPipe,
//     DatePipe,
//     DecimalPipe,
//     PercentPipe,
//     JsonPipe,
//     SlicePipe
//   ],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App {
//   name = 'rahul sharma';
//   salary = 50000;
//   joiningDate = new Date(2026, 11, 17);
//   performance = 0.85;
//   rating = 4.56789;
//   employee = {
//     id: 101,
//     name: 'Rahul Sharma',
//     department: 'IT'
//   };
// }



// import {Component} from '@angular/core';
// import {MaskPipe} from './mask-pipe';
// @Component({
//   selector: 'app-root',
//   imports: [MaskPipe],
//   templateUrl: './app.html'
// })
// export class App{
//   policyNumber= '123456789012';
//   accountNumber = '987654321098';
//   mobileNumber = '9876543210';
// }



// import {Component} from '@angular/core';
// // import {GradePipe} from './grade-pipe';
// import { FileSizePipe } from './file-size-pipe';
// import { FormsModule } from '@angular/forms';
// @Component({
//   selector: 'app-root',
//   imports: [FormsModule, FileSizePipe], //GradePipe
//   templateUrl: './app.html'
// })
// export class App{
//   inputnumber = 0;
// }

// import {Component} from '@angular/core';
// import { DiscountPipe } from './discount-pipe';
// import { CurrencyPipe } from '@angular/common';
// @Component({
//   selector: 'app-root',
//   imports: [DiscountPipe, CurrencyPipe], //GradePipe
//   templateUrl: './app.html'
// })
// export class App{
// }