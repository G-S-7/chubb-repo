import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';

export interface Employee {
    id: number;
    name: string;
    designation: string;
    department: string;
}
@Service()
export class EmployeeService {
    private http = inject(HttpClient);
    private apiUrl = 'http://localhost:5084/api/employees';
    getEmployees() {
        return this.http.get<Employee[]>(this.apiUrl);
    }
    getEmployeeById(id: number) {
        return this.http.get<Employee>(`${this.apiUrl}/${id}`);
    }
    addEmployee(e: Omit<Employee, 'id'>) {
        return this.http.post<Employee>(this.apiUrl, e);
    }
    updateEmployee(id: number, e: Employee) {
        return this.http.put<Employee>(
            `${this.apiUrl}/${id}`, e
        );
    }
    patchEmployee(id: number, e: Partial<Employee>) {
        return this.http.patch<Employee>(
            `${this.apiUrl}/${id}`, e
        );
    } 
    deleteEmployee(id: number) {
        return this.http.delete(`${this.apiUrl}/${id}`);
    }

}
