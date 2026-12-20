import { Component, inject, computed } from '@angular/core';
import { TicketService } from '../services/ticket';
@Component({
  imports: [],
  selector: 'app-admin',
  styleUrl: './admin.css',
  templateUrl: './admin.html',
})
export class Admin {
  ticketService = inject(TicketService);
  openTickets = computed(()=>this.ticketService.tickets().filter(t=>t.status==='Open'));
  resolveTicket(id:number){
    this.ticketService.resolveTicket(id);
  }
}
