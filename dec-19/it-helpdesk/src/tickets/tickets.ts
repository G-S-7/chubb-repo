import { Component, inject, signal, computed } from '@angular/core';
import { TicketService } from '../services/ticket';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router, ActivatedRoute} from '@angular/router';
@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-tickets',
  styleUrl: './tickets.css',
  templateUrl: './tickets.html',
})
export class Tickets {
  ticketService = inject(TicketService);
  router = inject(Router);
  priority = signal('All');
  activatedRoute = inject(ActivatedRoute);
  constructor(){
    this.activatedRoute.queryParamMap.subscribe(params=>{
      const value = params.get('priority');
      this.priority.set(value && ['High','Medium', 'Low'].includes(value)?value:'All')
    });
  }
  filteredTickets = computed(()=>this.ticketService.getfilteredtickets(this.priority()));
  changePriority(value: string){
     this.router.navigate(
    ['/dashboard/tickets'],
    {
      queryParams: {
        priority: value==='All'?null:value
      }
    }
  );
  }
}
