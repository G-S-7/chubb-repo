import { Routes } from '@angular/router';
import { Home } from '../Home';
import { Employees } from '../employees/employees';
import { ContactUs } from '../ContactUs';
export const routes: Routes = [
    {path:"", pathMatch:'full',component:Home},
    {path: "employees", component:Employees},
    {path:"contact-us", component: ContactUs}
];
