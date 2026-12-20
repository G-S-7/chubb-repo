import { Service, signal, inject } from '@angular/core';

export interface Ticket {
  id: number;
  issue: string;
  department: string;
  priority: string;
  status: string;
}
@Service()
export class TicketService {

  tickets = signal<Ticket[]>([
    {
      id: 101,
      issue: 'Laptop not working',
      department: 'IT',
      priority: 'High',
      status: 'Resolved'
    },
    {
      id: 102,
      issue: 'VPN connection failed',
      department: 'Finance',
      priority: 'High',
      status: 'Resolved'
    },
    {
      id: 103,
      issue: 'Password reset',
      department: 'HR',
      priority: 'Low',
      status: 'Resolved'
    },
    {
      id: 104,
      issue: 'Printer not responding',
      department: 'HR',
      priority: 'Medium',
      status: 'Open'
    },
    {
      id: 105,
      issue: 'Software installation',
      department: 'IT',
      priority: 'Low',
      status: 'Resolved'
    },
    {
      id: 106,
      issue: 'Email access issue',
      department: 'Finance',
      priority: 'Medium',
      status: 'Open'
    }
  ]);
  getfilteredtickets(priority: string): Ticket[] {
    if (priority === 'All') {
      return this.tickets();
    }

    return this.tickets().filter(ticket =>
      ticket.priority.toLowerCase() === priority.toLowerCase()
    );
  }
  getTicket(id: number) {
    return this.tickets().find(ticket => ticket.id === id);
  }
  resolveTicket(id: number) {
    this.tickets.update(tickets =>  //update a signal using its value
      tickets.map(ticket =>
        ticket.id === id ? { ...ticket, status: 'Resolved' } : ticket
      )
    );
  }

}
