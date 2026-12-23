import { Component } from '@angular/core';
import {ReactiveFormsModule, FormGroup, FormControl, FormArray, Validators} from '@angular/forms'
@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-employee-work-experience',
  styleUrl: './employee-work-experience.css',
  templateUrl: './employee-work-experience.html',
})
export class EmployeeWorkExperience {
  employeeForm = new FormGroup({
    employeeName: new FormControl('', Validators.required),
    employeeEmail: new FormControl('', Validators.required),
    experiences: new FormArray([
      this.createExperience()
    ])
  });
  createExperience(){
    return new FormGroup({
      company: new FormControl('', Validators.required),
      designation: new FormControl('', Validators.required),
      yoe: new FormControl(0, [Validators.required, Validators.min(0)]),
      prev_salary: new FormControl(0, [Validators.required, Validators.min(0)])
    });
  }
  get experiences(){
    return this.employeeForm.controls.experiences;
  }
  addExperience(){
    this.experiences.push(this.createExperience());
  }
  removeExperience(index: number){
    this.experiences.removeAt(index);
  }
  get totalExperience(){
    let total = 0;
    for(let exp of this.experiences.controls){
      total += exp.controls.yoe.value ?? 0;
    }
    return total;
  }
  submitDetails(){
    if(this.employeeForm.valid && this.experiences.length > 0){
      console.log(this.employeeForm.value);
    }
  }
}
