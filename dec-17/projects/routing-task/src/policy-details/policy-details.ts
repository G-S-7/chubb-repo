import { Component, inject } from '@angular/core';
import { Policy, PolicyService } from '../services/policies';
import { ActivatedRoute, RouterLink } from '@angular/router';
@Component({
  imports: [RouterLink],
  selector: 'app-policy-details',
  styleUrl: './policy-details.css',
  templateUrl: './policy-details.html',
})
export class PolicyDetails {
  policyService = inject(PolicyService);
  activatedRoute = inject(ActivatedRoute);
  id = Number(this.activatedRoute.snapshot.paramMap.get("id"));
  policy:Policy = this.policyService.getPolicy(this.id);
}
