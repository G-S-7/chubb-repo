import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-temperature',
  styleUrl: './temperature.css',
  templateUrl: './temperature.html',
})
export class Temperature {
  temp = 24;
  increase(){
    if(this.temp<30){
      this.temp++;
    }
  }
  decrease(){
    if(this.temp>16){
      this.temp--;
    }
  }
  reset(){
    this.temp = 24;
  }
}
