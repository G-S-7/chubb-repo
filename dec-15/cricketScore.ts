import { Component, OnDestroy, signal } from '@angular/core';
import { BehaviorSubject, Subscription } from 'rxjs';
@Component({
    selector: 'app-cricket-score',
    template: `
    <h2>Live Cricket Score</h2>
    <h1>{{score()}}</h1>
    <h3>Total Runs</h3>
    <button (click)="addOneRun()">+1</button>
    <button (click)="addFourRuns()">+4</button>
    <button (click)="addSixRuns()">+6</button>
    <button (click)="reset()">Reset Score</button>

    <h2>Subscriber 1</h2>
    @if(hasSubscribed1()){
        <h1>{{score()}}</h1>
        <button (click)="unsubscribe1()">Unsubscribe</button>
    }
    @else{
        <h1>---</h1>
        <button (click)="subscribe1()">Subscribe</button>
    }

    <h2>Subscriber 2</h2>
    @if(hasSubscribed2()){
        <h1>{{score()}}</h1>
        <button (click)="unsubscribe2()">Unsubscribe</button>
    }
    @else{
        <h1>---</h1>
        <button (click)="subscribe2()">Subscribe</button>
    }
    `
})
export class CricketScore implements OnDestroy {
    private scoreSubject = new BehaviorSubject<number>(0);
    score = signal(0);
    addOneRun() {
        let s = this.scoreSubject.getValue();
        this.scoreSubject.next(s + 1);
    }
    addFourRuns() {
        let s = this.scoreSubject.getValue();
        this.scoreSubject.next(s + 4);
    }
    addSixRuns() {
        let s = this.scoreSubject.getValue();
        this.scoreSubject.next(s + 6);
    }

    user1?: Subscription;
    user2?: Subscription;
    hasSubscribed2 = signal(false);
    hasSubscribed1 = signal(false);
    subscribe1() {
        this.user1?.unsubscribe;
        this.scoreSubject.subscribe(message => {
            this.score.update(()=>this.scoreSubject.getValue());
            console.log('User 1:', message);
        })
        this.hasSubscribed1.update(()=>true);
    }
    subscribe2() {
        this.user1?.unsubscribe;
        this.scoreSubject.subscribe(message => {
            this.score.update(()=>this.scoreSubject.getValue());
            console.log('User 2:', message);
        })
        this.hasSubscribed2.update(()=>true);
    }
    unsubscribe1(){
        this.user1?.unsubscribe();
        this.hasSubscribed1.update(()=>false);
    }
    unsubscribe2(){
        this.user2?.unsubscribe();
        this.hasSubscribed2.update(()=>false);
    }
    reset(){
        this.score.update(()=>0);
    this.unsubscribe1();
    this.unsubscribe2();
    }
    ngOnDestroy() {
        this.reset();
    this.scoreSubject.complete();

  }
}
