// import { Service, inject } from '@angular/core';
// import { HttpClient } from '@angular/common/http';

// export interface User { // the generic type argument which specifies that the data returned by the server will be of type User
//   id: number;
//   name: string;
//   email: string;
//   phone: string;
//   website: string;
// }

// @Service()
// export class UserService {
//   private http = inject(HttpClient);
//   private apiUrl = 'https://jsonplaceholder.typicode.com/users';
//   getUsers() {
//     return this.http.get<User[]>(this.apiUrl); // an observable
//   }
// }

import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
}
@Service()
export class UserService {
  private http = inject(HttpClient);
  private apiUrl = 'https://jsonplaceholder.typicode.com/users';
  getUsers() {
    return this.http.get<User[]>(this.apiUrl); //Observable<User>
  }
  getUserById(id: number) {
    return this.http.get<User>(`${this.apiUrl}/${id}`);
  }
  addUser(user: Omit<User, 'id'>) { //A utility type in TypeScript that returns a new User type without id field
    return this.http.post<User>(this.apiUrl, user);
  }
  updateUser(id: number, user: User) {
    return this.http.put<User>(`${this.apiUrl}/${id}`, user);
  }
  patchUser(id: number, user: Partial<User>) { //Passing only modified fields 
    return this.http.patch<User>(`${this.apiUrl}/${id}`, user); 
  }
  deleteUser(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}