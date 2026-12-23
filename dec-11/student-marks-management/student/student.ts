import { Component,  output } from '@angular/core';

@Component({
  selector: 'app-student',
  imports: [],
  templateUrl: './student.html',
  styleUrl: './student.css'
})
export class Student {
  mathmark = 75;
  sciencemark = 80;
  englishmark = 85;

  totalChanged = output<number>();

  calcTotal() {
    let newtotal = this.mathmark + this.sciencemark + this.englishmark;
    this.totalChanged.emit(newtotal);
  }
}