// import { Component } from '@angular/core';
// import { Observable } from 'rxjs';

// @Component({
//   selector: 'app-rxjs-demo',
//   imports: [],
//   templateUrl: './rxjs-demo.html',
//   styleUrl: './rxjs-demo.css'
// })
// export class RxjsDemo {

//   startObservable() {

//   let observable = new Observable<number>(subscriber => {

//     // SetTimeout has TWO parameters, 
//     // first is the callback function and 
//     // second is the time in milliseconds 

//     setTimeout(() => {
//       subscriber.next(10);
//     }, 1000); 
//     setTimeout(() => {
//       subscriber.next(20);
//     }, 2000);

//     setTimeout(() => {
//       subscriber.next(30);
//     }, 3000);

//     setTimeout(() => {
//       subscriber.next(40);
//       subscriber.complete();
//     }, 4000);

//   });

//   observable.subscribe(value => {
//     console.log('Received:', value);
//   });

//   console.log('Subscription started');

// }

//   }

// import { Component } from '@angular/core';
// import { Observable } from 'rxjs';

// @Component({
//   selector: 'app-rxjs-demo',
//   imports: [],
//   templateUrl: './rxjs-demo.html',
//   styleUrl: './rxjs-demo.css'
// })
// export class RxjsDemo {

//   startObservable() {

//     let observable = new Observable<number>(subscriber => {

//       subscriber.next(10);
//       subscriber.next(20);
//       subscriber.error('Something went wrong');
//       subscriber.next(30);

//       subscriber.complete();

//     });

//     observable.subscribe({

//       next: value => {
//         console.log('Received:', value);
//       },

//       error: err => {
//         console.log('Error:', err);
//       },

//       complete: () => {
//         console.log('Execution completed');
//       }

//     });

//   }

// }

// import { Component } from '@angular/core';
// import { Observable } from 'rxjs';

// @Component({
//   selector: 'app-rxjs-demo',
//   imports: [],
//   templateUrl: './rxjs-demo.html',
//   styleUrl: './rxjs-demo.css'
// })
// export class RxjsDemo {

//   startObservable() {

//   let observable = new Observable<number>(subscriber => {

//     subscriber.next(1500);
//     subscriber.next(1550);
//     subscriber.next(1480);

//     subscriber.error('Connection to server lost');

//   });

//   observable.subscribe({

//     next: price => {
//       console.log('Current stock price:', price);
//     },

//     error: err => {
//       console.log('Connection failed:', err);
//     },

//     complete: () => {
//       console.log('Market closed');
//     }

//   });

// }

// }

// import { Component } from '@angular/core';
// import { Observable, Subscription } from 'rxjs';

// @Component({
//   selector: 'app-rxjs-demo',
//   imports: [],
//   templateUrl: './rxjs-demo.html',
//   styleUrl: './rxjs-demo.css'
// })
// export class RxjsDemo {

//   subscription?: Subscription;

//   startObservable() {

//     this.stopObservable();

//     let observable = new Observable<number>(subscriber => {
// The code inside new Observable(function subscribe(subscriber) {...}) represents an "Observable execution", 
// a lazy computation that only happens for each Observer that subscribes. The execution produces multiple values over time, 
// either synchronously or asynchronously.

// There are three types of values an Observable Execution can deliver:

// "Next" notification: sends a value such as a Number, a String, an Object, etc.
// "Error" notification: sends a JavaScript Error or exception.
// "Complete" notification: does not send a value.

// "Next" notifications are the most important and most common type: 
// they represent actual data being delivered to a subscriber. 
// "Error" and "Complete" notifications may happen only once during the Observable Execution, and there can only be either one of them.
//       let timer = setInterval(() => {

//         let temperature = Math.floor(Math.random() * 15) + 20;

//         subscriber.next(temperature);

//       }, 1000);

//       return () => {
//         clearInterval(timer); // SetInterval, ClearInterval, SetTimeout, ClearTimeout, SetImmediate, ClearImmediate, RequestAnimationFrame, CancelAnimationFrame
//         console.log('Sensor stopped');
//       };

//     });

//     this.subscription = observable.subscribe({
//Observer: This shows how subscribe calls are not shared among multiple Observers of the same Observable. 
// When calling observable.subscribe with an Observer, the function subscribe in 
// new Observable(function subscribe(subscriber) {...}) is run for that given subscriber. 
// Each call to observable.subscribe triggers its own independent setup for that given subscriber.
//       next: temperature => {
//         console.log('Temperature:', temperature);
//       },

//       error: err => {
//         console.log('Error:', err);
//       },

//       complete: () => {
//         console.log('Completed');
//       }

//     });

//   }

//   stopObservable() {

//     this.subscription?.unsubscribe();

//   }

// }

// import { Component, signal, OnDestroy } from '@angular/core';
// import { interval, Subscription } from 'rxjs';

// @Component({
//   selector: 'app-rxjs-demo',
//   imports: [],
//   templateUrl: './rxjs-demo.html',
//   styleUrl: './rxjs-demo.css'
// })
// export class RxjsDemo implements OnDestroy {

//   counter = signal(0);

//   subscription?: Subscription;

//   startCounter() {

//     this.subscription?.unsubscribe();

//     this.subscription = interval(1000).subscribe(value => {

//       this.counter.set(value + 1);

//       console.log('Counter:', this.counter());

//     });

//   }

//   stopCounter() {

//     this.subscription?.unsubscribe();

//     console.log('Subscription stopped');

//   }

//   resetCounter() {

//     this.stopCounter();

//     this.counter.set(0);

//   }

//   // Home (100 images)      Todays Deals   About Us   Contact Us

//   ngOnDestroy() { // Lifecycle hook called when the component is destroyed

//     // unload all the 100 images and free up memory
//     console.log('Component is being destroyed');

//     this.stopCounter();

//   }

// }

// import { Component, signal, OnDestroy } from '@angular/core';
// import { of, Subscription } from 'rxjs';

// @Component({
//   selector: 'app-rxjs-demo',
//   imports: [],
//   templateUrl: './rxjs-demo.html',
//   styleUrl: './rxjs-demo.css'
// })
// export class RxjsDemo implements OnDestroy {

//   counter = signal(0);

//   subscription?: Subscription;

//   startObservable() {

//     this.stopObservable();

//     let observable = of(10, 20, 30, 40); // next and complete will be called immediately after subscription

//     this.subscription = observable.subscribe({

//       next: value => {
//         console.log(value);
//         this.counter.set(value);
//       },

//       error: err => {
//         console.log('Error:', err);
//       },

//       complete: () => {
//         console.log('Completed');
//       }

//     });

//   }

//   stopObservable() {

//     this.subscription?.unsubscribe();

//   }

//   ngOnDestroy() {

//     this.stopObservable();

//   }

// }

// import { Component, signal, OnDestroy } from '@angular/core';
// import { of, from, Subscription } from 'rxjs';

// @Component({
//   selector: 'app-rxjs-demo',
//   imports: [],
//   templateUrl: './rxjs-demo.html',
//   styleUrl: './rxjs-demo.css'
// })
// export class RxjsDemo implements OnDestroy {

//   counter = signal(0);

//   subscription?: Subscription;

//   startObservable() {

//   let employees = ['Rahul', 'Priya', 'David', 'Sneha'];

//   let observable = from(employees);

//   observable.subscribe({

//     next: value => console.log(value),

//     complete: () => console.log('Completed')

//   });

// }

//   stopObservable() {

//     this.subscription?.unsubscribe();

//   }

//   ngOnDestroy() {

//     this.stopObservable();

//   }

// }

// import { Component } from '@angular/core';
// import { timer, Subscription } from 'rxjs';

// @Component({
//   selector: 'app-rxjs-demo',
//   imports: [],
//   templateUrl: './rxjs-demo.html',
//   styleUrl: './rxjs-demo.css'
// })
// export class RxjsDemo {

//   subscription?: Subscription;

//   startObservable() {

//   console.log('Started');

//   timer(5000).subscribe({ //Used to emit a notification after a delay

//     next: value => console.log('Timer fired:', value),

//     complete: () => console.log('Completed')

//   });

// }

//   stopObservable() {
//     this.subscription?.unsubscribe();
//   }

// }

// import { Component, OnDestroy } from '@angular/core';
// import { timer, Subscription } from 'rxjs';

// @Component({
//   selector: 'app-rxjs-demo',
//   imports: [],
//   templateUrl: './rxjs-demo.html',
//   styleUrl: './rxjs-demo.css'
// })
// export class RxjsDemo implements OnDestroy {

//   subscription?: Subscription; //A Subscription is an object that represents a disposable resource, usually the execution of an Observable. 

//   startObservable() {

//     this.stopObservable();

//     console.log('Started');

//     this.subscription = timer(3000, 1000).subscribe({

//       next: value => console.log('Timer fired:', value), // incremented by 1 every second after the initial delay of 3 seconds

//       error: err => console.log('Error:', err),

//       complete: () => console.log('Completed')

//     });

//   }

//   stopObservable() {

//     this.subscription?.unsubscribe(); // just disposes the resource held by the subscription

//   }

//   ngOnDestroy() {

//     this.stopObservable();

//   }

// }

// import { Component } from '@angular/core';
// import { of, map, filter, interval, take} from 'rxjs';

// @Component({
//   selector: 'app-rxjs-demo',
//   imports: [],
//   templateUrl: './rxjs-demo.html',
//   styleUrl: './rxjs-demo.css'
// })
// export class RxjsDemo {

//   startObservable() {

//     // let observable = of(100, 200, 300, 400);

//     // observable.pipe( // attach operators to the observable using pipe

//     //   map(price => price + price * 0.18)

//     // ).subscribe(value => {

//     //   console.log(value);

//     // });

//     // let observable = of(10, 15, 20, 25);
//     // observable.pipe(
//     //   filter(value => value % 2 === 0)
//     // ).subscribe(value => {
//     //   console.log(value);
//     // });

//     interval(10).pipe(
//       map(value=> value+1),
//       filter(value => value % 2 === 0),
//       take(5)
//     ).subscribe({
//       next:value=>console.log(value),
//       complete: ()=> console.log('Completed')
//     })

//   }

// }
// interval(period) → When you want a fixed delay before the first emission and then repeat.
// timer(initialDelay, period) → When you want control over the first emission timing (including immediate start) and then repeat.

// import { Component } from '@angular/core';
// import {of, map, from, filter, interval, take} from 'rxjs';
// @Component({
//   selector:'app-rxjs-demo',
//   templateUrl: './rxjs-demo.html'
// })
// export class RxjsDemo{
//   squareNumbers(){
//     console.log("Squared Values:");
//     let observable = of(1, 2, 3, 4);
//     observable.pipe(
//       map(value=>value*value)
//     ).subscribe(value=>{console.log(value)});
//   }
//   filterSalaries(){
//     console.log("Filtered Salaries:");
//     let observable = from([24000, 232000, 213000, 12000]);
//     observable.pipe(
//       filter(value=>value>50000)
//     ).subscribe(value=>{console.log(value)});
//   }
//   generateTenNumbers(){
//     console.log("Ten Numbers:")
//     interval(1000).pipe(take(10)).subscribe(value=>{console.log(value)});
//   }
//   generateMultiplesOf5(){
//     console.log("Multiples Of 5:")
//     interval(1000).pipe(filter(value=>value%5==0),take(10)).subscribe(value=>{console.log(value)});
//   }
//   squareOfOddNos(){
//     console.log("Squares of Odd Numbers:");
////Using the pipe() function to make new operators
//     interval(1000).pipe(
//       filter(value=>value%2==1),
//       map(value=>value*value),
//       take(5)
////A Pipeable Operator is essentially a pure function which takes one Observable as input and generates another Observable as output. Subscribing to the output Observable will also subscribe to the input Observable.
//     ).subscribe(value=>{
//       console.log(value);
//     })
//   }
// }

// import { Component } from '@angular/core';
// import { Subject } from 'rxjs';

// @Component({
//   selector: 'app-rxjs-demo',
//   imports: [],
//   templateUrl: './rxjs-demo.html',
//   styleUrl: './rxjs-demo.css'
// })
// export class RxjsDemo {

//   startObservable() {

//     let subject = new Subject<number>();

//     subject.subscribe(value => {
//       console.log('Subscriber 1:', value);
//     });

//     subject.next(10);
//     subject.next(20);

//     subject.subscribe(value => {
//       console.log('Subscriber 2:', value);
//     });
//     subject.next(30);

//     subject.complete();

//   }

// }


// import { Component, OnDestroy } from '@angular/core';
// import { Subject, Subscription } from 'rxjs';

// @Component({
//   selector: 'app-rxjs-demo',
//   imports: [],
//   templateUrl: './rxjs-demo.html',
//   styleUrl: './rxjs-demo.css'
// })
// export class RxjsDemo implements OnDestroy {

//   notifications = new Subject<string>();

//   user1?: Subscription;
//   user2?: Subscription;

//   subscribeUser1() {

//     this.user1?.unsubscribe();

//     this.user1 = this.notifications.subscribe(message => {
//       console.log('User 1:', message);
//     });

//   }

//   subscribeUser2() {

//     this.user2?.unsubscribe();

//     this.user2 = this.notifications.subscribe(message => {
//       console.log('User 2:', message);
//     });

//   }

//   sendNotification() {

//     this.notifications.next('New order received');

//   }

//   unsubscribeUser1() {

//     this.user1?.unsubscribe();

//   }

//   unsubscribeUser2() {

//     this.user2?.unsubscribe();

//   }

//   ngOnDestroy() {

//     this.user1?.unsubscribe();
//     this.user2?.unsubscribe();
//     this.notifications.complete();

//   }

// }

// import { Component } from '@angular/core';
// import { BehaviorSubject } from 'rxjs';

// @Component({
//   selector: 'app-rxjs-demo',
//   imports: [],
//   templateUrl: './rxjs-demo.html',
//   styleUrl: './rxjs-demo.css'
// })
// export class RxjsDemo {

//   startObservable() {

//     let subject = new BehaviorSubject<number>(0);

//     subject.subscribe(value => {
//       console.log('Subscriber 1:', value);
//     });

//     subject.next(10);
//     subject.next(20);

//     subject.subscribe(value => {
//       console.log('Subscriber 2:', value);
//     });

//     subject.next(30);
//     subject.next(40);

//     subject.complete();

//   }

// }

import { Component, OnDestroy } from '@angular/core';
import { BehaviorSubject, Subscription } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo',
  imports: [],
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css'
})
export class RxjsDemo implements OnDestroy{
  count:number = 0;
  notifications = new BehaviorSubject<number>(this.count);
  user1?: Subscription;
  user2?: Subscription;
  subscribedUser1 = ()=> this.user1?true:false;
  subscribedUser2 = ()=> this.user2?true:false;
  subscribeUser1() {
    this.user1?.unsubscribe();
    this.user1 = this.notifications.subscribe(message => {
      console.log('User 1:', message);
    });
  }

  subscribeUser2() {
    this.user2?.unsubscribe();
    this.user2 = this.notifications.subscribe(message => {
      console.log('User 2:', message);
    });
    //observable.subscribe(observer);
  }

  addProduct() {
    this.count+=1;
    this.notifications.next(this.count);
  }

  removeProduct(){
    this.count-=1;
    this.notifications.next(this.count);
  }

  unsubscribeUser1() {
    this.user1?.unsubscribe();
    this.user1=undefined;
  }

  unsubscribeUser2() {
    this.user2?.unsubscribe();
    this.user2 = undefined;
  }

  reset(){
    this.count = 0;
    this.unsubscribeUser1();
    this.unsubscribeUser2();
  }

  ngOnDestroy() {
    this.user1?.unsubscribe();
    this.user2?.unsubscribe();
    this.notifications.complete();
  }
}