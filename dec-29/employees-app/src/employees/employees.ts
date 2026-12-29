import { Component, inject, signal } from '@angular/core';
import { EmployeeService, Employee } from '../employee-service';
import {FormsModule} from '@angular/forms';
@Component({
  imports: [FormsModule],
  selector: 'app-employees',
  styleUrl: './employees.css',
  templateUrl: './employees.html',
})
export class Employees {
  employeeService = inject(EmployeeService);
  employees = signal<Employee[]>([]);
  searchId: number|null = null;
  message = signal('');
  newEmployee = {
    name: '',
    designation: '',
    department: ''
  }
  loadEmployees(){
    this.employeeService.getEmployees().subscribe({
      next: data=>{
        this.employees.set(data);
        this.message.set('Employees data loaded');
      },
      error: err=>{
        console.log(err);
        this.message.set('Unable to load employees data');
      }
    });
  }
  loadEmployeeById(){
    if(this.searchId==null || this.searchId<=0){
      alert("Enter valid Employee Id");
      return;
    }
    this.employeeService.getEmployeeById(this.searchId).subscribe({
      next: (data)=>{
        this.employees.set([data]);
      },
      error:(err)=>{
        console.log(err);
        this.employees.set([]);
        alert('Employee not found');
      }
    });
  }
  addEmployee(){
    this.employeeService.addEmployee(this.newEmployee).subscribe({
      next:()=>{
        alert('Employee data added successfully');
        this.newEmployee = {
          name: '',
          designation: '',
          department: ''
        };
        this.loadEmployees();
      },
      error: (err)=>console.error(err)
    });
  }
  deleteEmployee(id: number){
    this.employeeService.deleteEmployee(id).subscribe({
      next: data=>{
        console.log('Deleted:', data);
        this.employees.update(oldData=>oldData.filter(e=>e.id!==id));
        this.message.set('Postt deleted successfully');
      },
      error: err=> console.log(err)
    })
  }
}
