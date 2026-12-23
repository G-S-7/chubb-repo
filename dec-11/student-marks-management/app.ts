import { Component } from '@angular/core';
import { Student } from './student/student';
@Component({
  imports: [ Student],
  templateUrl: './app.html'
})
export class App {
    name = 'Arjun Kumar';
    total = 240;
    result = 'Pass';

    updateTotal(newTotal: number) {
      this.total = newTotal;
      this.result = (this.total >= 120)? 'Pass':'Fail';
    }
}