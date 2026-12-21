import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Temperature } from './temperature';
import { describe, beforeEach, it, expect } from 'vitest';
describe('Temperature', () => {
  let component: Temperature;
  let fixture: ComponentFixture<Temperature>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [Temperature],
    });

    fixture = TestBed.createComponent(Temperature);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should set initial temperature', ()=>{
    expect(component.temp).toBe(24);
  })

  it('should increase temperature', ()=>{
    component.increase();
    expect(component.temp).toBe(25);
  })

  it('should decrease temperature', ()=>{
    component.decrease();
    expect(component.temp).toBe(23);
  })

  it('should increase twice and reset', ()=>{
    component.increase();
    component.increase();
    component.reset();
    expect(component.temp).toBe(24);
  })

  it('should not increase temperature beyond 30', ()=>{
    component.temp = 30;
    component.increase();
    expect(component.temp).toBe(30);
  })

  it('should not decrease temperature below 16', ()=>{
    component.temp = 16;
    component.decrease();
    expect(component.temp).toBe(16);
  })

  it('should increase temperature on button click', ()=>{
    let button  = fixture.nativeElement.querySelector('#increment');
    button.click();
    fixture.detectChanges();
    let displayedTemp = fixture.nativeElement.querySelector("#temp");
    expect(displayedTemp.textContent.trim()).toBe('25°C');
  })

  it('should decrease temperature on button click', ()=>{
    let button  = fixture.nativeElement.querySelector('#decrement');
    button.click();
    fixture.detectChanges();
    let displayedTemp = fixture.nativeElement.querySelector("#temp");
    expect(displayedTemp.textContent.trim()).toBe('23°C');
  })

  it('should reset temperature on button click', ()=>{
    let button  = fixture.nativeElement.querySelector('#reset');
    button.click();
    fixture.detectChanges();
    let displayedTemp = fixture.nativeElement.querySelector("#temp");
    expect(displayedTemp.textContent.trim()).toBe('24°C');
  })
});
