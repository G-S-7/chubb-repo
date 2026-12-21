import { Component } from '@angular/core';
// import { Counter } from '../counter/counter';
import { Temperature } from '../temperature/temperature'; 
@Component({
  imports: [Temperature],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
}
