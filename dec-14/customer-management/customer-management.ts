import { Component } from '@angular/core';
import {JsonPipe} from '@angular/common';
import {ReactiveFormsModule, FormGroup, FormControl, FormArray, Validators} from '@angular/forms';
@Component({
  imports: [ReactiveFormsModule, JsonPipe],
  selector: 'app-customer-management',
  styleUrl: './customer-management.css',
  templateUrl: './customer-management.html',
})
export class CustomerManagement {
  customerForm = new FormGroup({
    name: new FormControl('', Validators.required),
    mobile: new FormControl('', [
      Validators.required, Validators.minLength(10), Validators.maxLength(10)
    ]),
    addresses: new FormArray([
      new FormControl('', Validators.required),
      new FormControl('', Validators.required)
    ])
    });

    addAddress(){
      this.addresses.push(new FormControl('', Validators.required))
    }
    removeAddress(index: number){
      this.addresses.removeAt(index);
    }
    submitForm(){
      if(this.customerForm.valid){
        console.log(this.customerForm.value);
      }
    }
    clearAllAddresses(){
      this.addresses.clear();
    }

  get addresses(): FormArray {
    return this.customerForm.get('addresses') as FormArray;
  }
   get len(){
 return this.addresses.length;
   }
}
