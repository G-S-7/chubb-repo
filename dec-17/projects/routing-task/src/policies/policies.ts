import { Component, inject } from '@angular/core';
import {Policy, PolicyService} from '../services/policies'
import { RouterLink } from '@angular/router';
@Component({
  imports: [RouterLink],
  selector: 'app-policies',
  styleUrl: './policies.css',
  templateUrl: './policies.html',
})
export class Policies {
  policyService = inject(PolicyService);
  policies: Policy[]= this.policyService.policies;
}
