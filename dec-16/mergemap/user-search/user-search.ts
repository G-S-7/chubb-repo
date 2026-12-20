import {
  Component, inject, signal, OnDestroy
} from '@angular/core';

import {
  Subject, mergeMap, Subscription, catchError, EMPTY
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
  users = signal<User[]>([]);
  subscription: Subscription;
  constructor() {
    this.subscription = this.searchSubject.pipe(
      mergeMap(id =>
        this.userService.getUserById(id).pipe(
          catchError(err => {
            console.log('API Error:', err);
            return EMPTY;
          })
        )
      )
      //Returns an Observable that emits items based on applying a function that you supply to each item emitted by the source Observable, where that function returns an Observable, and then merging those resulting Observables and emitting the results of this merger.
    ).subscribe(data => {
      this.users.update(oldUsers => [
        ...oldUsers,
        data 
      ]);
      console.log('Received:', data);
    });
  }
  searchUser(id: number) {
    console.log('Requesting User:', id);
    this.searchSubject.next(id);
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}