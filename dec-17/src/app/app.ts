// import { Component, signal } from '@angular/core';
// import { Employee } from './employee/employee';

// @Component({
//   selector: 'app-root',
//   imports: [Employee],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App {

//   showEmployee = signal(false);

//   salary = signal(50000);

//   showComponent() {
//     this.showEmployee.set(true);
//   }

//   hideComponent() {
//     this.showEmployee.set(false);
//   }

//   increaseSalary() {
//     this.salary.update(value => value + 5000);
//   }

// }

import { Component } from '@angular/core';
// import { Highlight } from './highlight';
import {ChangeFont} from './change-font'
// import { Card } from './card/card';
@Component({
  selector: 'app-root',
  imports: [ChangeFont], // ChangeFont, Highlight, Card
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}