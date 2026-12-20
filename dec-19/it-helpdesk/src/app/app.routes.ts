import { Routes } from '@angular/router';
import { Home } from '../home/home';
import { Login } from '../login/login';
import { Admin } from '../admin/admin';
import { authGuard } from '../auth-guard';
import { adminGuard } from '../admin-guard';
import { AccessDenied } from '../access-denied/access-denied';
import {ticketResolver} from '../ticket-resolver'
export const routes: Routes = [
    { path: '', component: Home },
    { path: 'login', component: Login },
    {
        path: 'dashboard', canActivate: [authGuard],
        loadComponent: () => import('../dashboard/dashboard').then(m => m.Dashboard),
        children: [
            { path: 'tickets', loadComponent: () => import('../tickets/tickets').then(m => m.Tickets) },
            {
                path: 'tickets/:id',
                resolve: {
                    ticket: ticketResolver
                }, loadComponent: () => import('../ticket-details/ticket-details').then(m => m.TicketDetails)
            },
            { path: 'summary', loadComponent: () => import('../summary/summary').then(m => m.Summary) }
        ]
    },
    { path: 'admin', canActivate: [adminGuard], component: Admin },
    { path: 'access-denied', component: AccessDenied }
];
