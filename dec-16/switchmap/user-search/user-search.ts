import {
  Component, inject, signal, OnDestroy
} from '@angular/core';

import {
  Subject, switchMap, Subscription, catchError, of
} from 'rxjs';

import { UserService, User } from '../user-service';

@Component({
  selector: 'app-user-search',
  imports: [],
  templateUrl: './user-search.html'
})
export class UserSearch implements OnDestroy {
  userService = inject(UserService);
  searchSubject = new Subject<number>();
  user = signal<User | null>(null);
  subscription: Subscription;
  constructor() {
    this.subscription = this.searchSubject.pipe(
      switchMap(id => this.userService.getUserById(id).pipe(catchError(() => of(null))))
//Returns an Observable that emits items based on applying a function that you supply to each item emitted by the source Observable, where that function returns an (so-called "inner") Observable. Each time it observes one of these inner Observables, the output Observable begins emitting the items emitted by that inner Observable. 
// When a new inner Observable is emitted, switchMap stops emitting items from the earlier-emitted inner Observable and begins emitting items from the new one. It continues to behave like this for subsequent inner Observables.
    ).subscribe(data => {
      this.user.set(data);
      console.log('Received:', data);
    });
  }
  searchUser(id: number) {
    console.log('Searching for:', id);
    this.user.set(null);
    this.searchSubject.next(id);
  }
  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}