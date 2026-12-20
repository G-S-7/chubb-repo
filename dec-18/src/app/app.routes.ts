// import { Routes } from '@angular/router';
// import { Employees } from './employees/employees';

// export const routes: Routes = [
//   { path: 'employees', component: Employees }
// ];


// import { Routes } from '@angular/router';
// import { Employees } from './employees/employees';
// import { EmployeeList } from './employee-list/employee-list';
// import { AddEmployee } from './add-employee/add-employee';
// import { EmployeeReports } from './employee-reports/employee-reports';

// export const routes: Routes = [

//   {
//     path: 'employees',
//     component: Employees,
// // nested routing
//     children: [
//       { path: 'list', component: EmployeeList },
//       { path: 'add', component: AddEmployee },
//       { path: 'reports', component: EmployeeReports },
//       { path: '', redirectTo: 'list', pathMatch: 'full' }
//     ]
//   },

//   { path: '', redirectTo: 'employees', pathMatch: 'full' }

// ];




// import { Routes } from '@angular/router';
// import { Home } from './home/home';
// import { Payroll } from './payroll/payroll';
// import { Reports } from './reports/reports';
// export const routes: Routes = [
//   { path: '', component: Home },
//   { path: 'payroll', component: Payroll },
//   { path: 'reports', component: Reports }
// ];

//Eagerly loading route components like this means that the browser has to download and parse all of the JavaScript for these components as part of your initial page load, but the components are available to Angular immediately.
// While including more JavaScript in your initial page load leads to slower initial load times, this can lead to more seamless transitions as the user navigates through an application.
// import { Routes } from '@angular/router';
// import { Home } from './home/home';

// export const routes: Routes = [

//   { path: '', component: Home },

//   {
//     path: 'payroll',
//     loadComponent: () =>
//       import('./payroll/payroll').then(m => m.Payroll)
//   },

//   {
//     path: 'reports',
//     loadComponent: () =>
//       import('./reports/reports').then(m => m.Reports)
//   }

// ];

//The loadComponent and loadChildren properties accept a loader function that returns a Promise that resolves to an Angular component or a set of routes respectively. 
//If the lazily loaded file uses a default export, you can return the import() promise directly without an additional .then call to select the exported class.
// Lazily loading routes can significantly improve the load speed of your Angular application by removing large portions of JavaScript from the initial bundle. These portions of your code compile into separate JavaScript "chunks" that the router requests only when the user visits the corresponding route.


// In general, eager loading is recommended for primary landing page(s) while other pages would be lazy-loaded.



// import { Routes } from '@angular/router';
// import { Home } from './home/home';
// import { Login } from './login/login';
// import { authGuard } from './auth-guard';

// export const routes: Routes = [

//   { path: '', component: Home },

//   { path: 'login', component: Login },

//   {
//     path: 'payroll',
//     canActivate: [authGuard],
//     loadComponent: () =>
//       import('./payroll/payroll').then(m => m.Payroll)
//   },

//   {
//     path: 'reports',
//     loadComponent: () =>
//       import('./reports/reports').then(m => m.Reports)
//   }

// ];



//             import { Routes } from '@angular/router';
// import { Home } from './home/home';
// import { Login } from './login/login';
// import { authGuard } from './auth-guard';
// import { reportsResolver } from './reports-resolver';

// export const routes: Routes = [

//   { path: '', component: Home },

//   { path: 'login', component: Login },

//   {
//     path: 'payroll',
//     canActivate: [authGuard],
//     loadComponent: () =>
//       import('./payroll/payroll').then(m => m.Payroll)
//   },

//   {
//     path: 'reports',

//     loadComponent: () =>
//       import('./reports/reports').then(m => m.Reports),

//     resolve: {
//       reportData: reportsResolver
//     }
//   }

// ];



import { Routes } from '@angular/router';

import { Home } from './learning-portal/home/home';
import { Courses } from './learning-portal/courses/courses';
import { CourseList } from './learning-portal/course-list/course-list';
import { CourseDetails } from './learning-portal/course-details/course-details';
import { Dashboard } from './learning-portal/dashboard/dashboard';
import { Login } from './learning-portal/login/login';
import { authGuard } from './learning-portal/auth-guard';
import { coursesResolver } from './learning-portal/resolvers/courses-resolver';
import { courseDetailsResolver } from './learning-portal/resolvers/course-details-resolver';

export const routes: Routes = [
  {path: '',    component: Home  },
  {path: 'courses',    component: Courses,
    children: [
      {path: '',component: CourseList,resolve: {courses: coursesResolver}},
      {path: ':id',component: CourseDetails,resolve: {course: courseDetailsResolver}}
    ]
  },

  {path: 'dashboard', component: Dashboard, canActivate: [authGuard]},

  {path: 'login',component: Login},

  {path: '**',redirectTo: ''}

];
