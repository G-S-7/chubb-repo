import { Component, inject } from '@angular/core';
import {CalculatorService} from '../calculator';
@Component({
  imports: [],
  selector: 'app-calculator',
  styleUrl: './calculator.css',
  templateUrl: './calculator.html',
})
export class Calculator {
  a:number = 0;
  b:number = 0;
  op:string = '';
  result: number = 0;
  calculatorService = inject(CalculatorService);
  //A dependency is any object, value, function, or service that a class requires to work but does not create itself. 
  // Instead, you provide it from the outside, creating a clear relationship between different parts of the application.
  //An Angular service is a TypeScript class decorated with @Service, which allows you to inject an instance of the class as a dependency.
  //  Services are the most common way of sharing data and functionality across an application.
  calculate(){
    switch(this.op){
      case '+':this.result = this.calculatorService.add(this.a, this.b);
      break;
      case '-': this.result=this.calculatorService.subtract(this.a, this.b);
      break;
      case '*':this.result = this.calculatorService.multiply(this.a, this.b);
      break;
      case '/':this.result = this.calculatorService.divide(this.a, this.b);
      break;
      default:
        this.result = 0;
        break;
  }
}
}
