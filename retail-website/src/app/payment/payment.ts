import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './payment.html',
  styleUrl: './payment.css'
})
export class Payment {

  payment = {
    name: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  };

  paid = false;

  submitPayment() {
    this.paid = true;
  }
}