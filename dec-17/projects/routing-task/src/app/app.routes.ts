import { Routes } from '@angular/router';
import { Home } from '../home/home';
import { Policies } from '../policies/policies';
import { About } from '../about/about';
import { PageNotFound } from '../page-not-found/page-not-found';
import { PolicyDetails } from '../policy-details/policy-details';

export const routes: Routes = [
    {path:"", pathMatch:"full", redirectTo:"/home"},
    {path:"home", component:Home},
    {path:"policies", pathMatch:"full", component:Policies},
    {path:"policies/:id", component:PolicyDetails},
    {path:"about", component:About},
    {path:"**", component:PageNotFound}
];
