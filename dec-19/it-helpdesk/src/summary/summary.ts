import { Component, inject, computed } from '@angular/core';
import { TicketService } from '../services/ticket';

@Component({
  imports: [],
  selector: 'app-summary',
  styleUrl: './summary.css',
  templateUrl: './summary.html',
})
export class Summary {
  ticketService = inject(TicketService);
  total = computed(()=>this.ticketService.tickets().length);
  open = computed(()=>this.ticketService.tickets().filter(
    ticket=>ticket.status==='Open'
  ).length);
  resolved = computed(()=>this.ticketService.tickets().filter(
    ticket=>ticket.status==='Resolved'
  ).length);
}
