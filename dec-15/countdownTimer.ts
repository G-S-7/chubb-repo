import {Component, signal, OnDestroy} from '@angular/core';
import {interval, Subscription} from 'rxjs';
@Component({
    selector: 'app-countdown-timer',
    template:`
    <h3>Countdown Timer</h3>
    <h1>{{00}}:{{count()}}</h1>
    <p>Ready to start</p>
    <button (click)="startCounter()">Start Timer</button>
    <button (click)="stopCounter()">Stop Timer</button>
    <button (click)="resetCounter()">Reset Timer</button>
    `
})
export class CountdownTimer implements OnDestroy{
    count = signal(10);
    subscription?:Subscription;

    startCounter(){
        this.subscription?.unsubscribe();
        this.subscription = interval(1000).subscribe(() => {

      if (this.count() > 0) {
        this.count.update(value => value - 1);
      } else {
        this.subscription?.unsubscribe();
      }

    });
    }

    stopCounter(){
        this.subscription?.unsubscribe();
    }

    resetCounter(){
        this.stopCounter();
        this.count.set(10);
    }

    ngOnDestroy(){
        this.stopCounter();
    }
}