import { Component, inject} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Ticket } from '../services/ticket';
@Component({
  imports: [RouterLink],
  selector: 'app-ticket-details',
  styleUrl: './ticket-details.css',
  templateUrl: './ticket-details.html',
})
export class TicketDetails {
  route = inject(ActivatedRoute);
  ticket: Ticket|undefined = this.route.snapshot.data['ticket']; //data=The static and resolved data of this route
}
