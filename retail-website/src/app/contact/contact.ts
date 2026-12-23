import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms'

@Component({
  imports: [FormsModule],
  selector: 'app-contact',
  styleUrl: './contact.css',
  templateUrl: './contact.html',
})
export class Contact {
  message = {
    name:"", email:"", text:""
  }
  submitted = false;
  sendMessage(){
    this.submitted = true;
    console.log(this.message);
  }
}


