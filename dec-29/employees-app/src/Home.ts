import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({
  imports: [RouterLink],
  template: `
  <h1>Home</h1>
  <a routerLink="/employees">View employee records</a>
  `
})
export class Home {
}
