import { Component, inject, signal } from '@angular/core';
import {Router, RouterOutlet, RouterLink, NavigationStart, NavigationEnd, NavigationCancel, NavigationError} from '@angular/router'
@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  router = inject(Router);
  loading  = signal(false);
  constructor(){
    this.router.events.subscribe(event=>{
      if(event instanceof NavigationStart){
        this.loading.set(
          /^\/dashboard\/tickets\/\d+(?:[?#]|$)/.test(
            event.url
          )
        );
      }
      if(event instanceof NavigationEnd ||
        event instanceof NavigationCancel ||
        event instanceof NavigationError
      ){ this.loading.set(false);  }
    });
  }
}
