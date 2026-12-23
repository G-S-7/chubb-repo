// import { Component } from '@angular/core';
// import { ReactiveFormsModule, FormGroup, FormControl, FormArray, Validators } from '@angular/forms';
// @Component({
//   imports: [ReactiveFormsModule],
//   selector: 'app-account-reg',
//   styleUrl: './account-reg.css',
//   templateUrl: './account-reg.html',
// })
// export class AccountReg {
//   accountForm = new FormGroup({
//     username: new FormControl('', Validators.required),
//     samplePassword: new FormControl('', Validators.required),
//     confirmPassword: new FormControl('', Validators.required)
//   });
//   get validUsername(){
//     return this.accountForm.controls.username.value?.includes(' ') ?? true;
//   }
//   get validPasswords(){
//     return this.accountForm.controls.samplePassword.value===this.accountForm.controls.confirmPassword.value;
//   }
//   register(){
//     if(this.accountForm.valid && this.validUsername && this.validPasswords)
//     console.log(this.accountForm.value);
//   }
// }
import { Component } from '@angular/core';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
  // This is the base class for FormControl, FormGroup, and FormArray.
// It provides some of the shared behavior that all controls and groups of controls have, ...
  ValidationErrors
} from '@angular/forms';

@Component({
  selector: 'app-account-registration',
  imports: [ReactiveFormsModule],
  templateUrl: './account-reg.html',
  styleUrl: './account-reg.css'
})
export class AccountRegistration {

  registrationForm = new FormGroup({

    username: new FormControl('', [
      Validators.required,
      this.noSpaces
    ]),

    mobileno: new FormControl('', [
      Validators.required,
      this.tenDigits
    ]),

    password: new FormControl('', [
      Validators.required,
      Validators.minLength(6)
    ]),

    confirmPassword: new FormControl('', [
      Validators.required
    ])

  }, {
    validators: this.passwordMatch //form validator
  });

//define ValidationErrors
  noSpaces(control: AbstractControl): ValidationErrors | null {
    if (control.value?.includes(' ')) { // null.includes(' ') will throw an error if control.value is null or undefined, so we use optional chaining (?.) to safely check for spaces
      return { spacesNotAllowed: true };
    }
    return null;
  }

  tenDigits(control: AbstractControl): ValidationErrors | null {
    const mobile = String(control.value ?? '');
  if (!/^[1-9][0-9]{9}$/.test(mobile)) {
    return { invalidMobileNumber: true };
  }
  return null;
  }


  passwordMatch(control: AbstractControl): ValidationErrors | null {
    let password = control.get('password')?.value;
    let confirmPassword = control.get('confirmPassword')?.value;
    if (password !== confirmPassword) {
      return { passwordMismatch: true };
    }
    return null;
  }


  register() {
    if (this.registrationForm.valid) {
      console.log('Registration Successful');
    }
  }

}         