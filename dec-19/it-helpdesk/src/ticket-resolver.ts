import { ResolveFn } from '@angular/router';
import { TicketService, Ticket} from './services/ticket';
import { inject } from '@angular/core';
import {timer, map} from 'rxjs';
export const ticketResolver: ResolveFn<Ticket|undefined> = (route, state) => {
  const ticketService = inject(TicketService);
  const id = Number(route.paramMap.get('id'));
  return timer(3000).pipe(
    map(()=>ticketService.getTicket(id))
  );
};
