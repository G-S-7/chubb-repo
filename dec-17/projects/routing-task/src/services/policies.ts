import { Service } from '@angular/core';
export interface Policy{
  id:number;
  name:string;
  description:string;
  category: string;
  premium:number;
  coverage: number;
  duration: string;
  status:string;
}
@Service()
export class PolicyService {
   policies = [
  {
    id: 1,
    name: "Term Life Insurance",
    description: "Provides financial protection to beneficiaries in case of the policyholder's death.",
    category: "Life Insurance",
    premium: 12000,
    coverage: 5000000,
    duration: "20 Years",
    status: "Active"
  },
  {
    id: 2,
    name: "Health Insurance",
    description: "Covers hospitalization, medical treatments, and eligible healthcare expenses.",
    category: "Health Insurance",
    premium: 15000,
    coverage: 1000000,
    duration: "1 Year",
    status: "Active"
  },
  {
    id: 3,
    name: "Car Insurance",
    description: "Provides coverage against accidents, theft, and damage to insured vehicles.",
    category: "Vehicle Insurance",
    premium: 8500,
    coverage: 800000,
    duration: "1 Year",
    status: "Active"
  },
  {
    id: 4,
    name: "Two Wheeler Insurance",
    description: "Covers accidental damage, theft, and third-party liabilities for motorcycles.",
    category: "Vehicle Insurance",
    premium: 2500,
    coverage: 150000,
    duration: "1 Year",
    status: "Active"
  },
  {
    id: 5,
    name: "Family Health Insurance",
    description: "Provides medical coverage for multiple family members under one policy.",
    category: "Health Insurance",
    premium: 25000,
    coverage: 2000000,
    duration: "1 Year",
    status: "Active"
  },
  {
    id: 6,
    name: "Travel Insurance",
    description: "Covers eligible medical emergencies, trip cancellations, and lost baggage.",
    category: "Travel Insurance",
    premium: 3000,
    coverage: 500000,
    duration: "30 Days",
    status: "Active"
  },
  {
    id: 7,
    name: "Home Insurance",
    description: "Protects residential property against covered risks such as fire, theft, and natural disasters.",
    category: "Property Insurance",
    premium: 7000,
    coverage: 3000000,
    duration: "1 Year",
    status: "Active"
  },
  {
    id: 8,
    name: "Personal Accident Insurance",
    description: "Provides financial compensation for covered accidental injuries or disabilities.",
    category: "Accident Insurance",
    premium: 4500,
    coverage: 1000000,
    duration: "1 Year",
    status: "Active"
  },
  {
    id: 9,
    name: "Child Education Insurance",
    description: "Helps families save for future education expenses while providing life insurance protection.",
    category: "Life Insurance",
    premium: 18000,
    coverage: 1500000,
    duration: "15 Years",
    status: "Active"
  },
  {
    id: 10,
    name: "Senior Citizen Health Insurance",
    description: "Provides medical coverage designed for senior citizens.",
    category: "Health Insurance",
    premium: 30000,
    coverage: 500000,
    duration: "1 Year",
    status: "Inactive"
  }
];
  getPolicy(id: number){
    return this.policies.filter(p=>p.id===id)?.[0];
  }
}
