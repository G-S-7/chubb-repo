import { TestBed } from '@angular/core/testing';
import { Library } from './library';
import {describe, it, expect, beforeEach} from 'vitest';
describe('Library Service', () => {
  let service: Library;
  beforeEach(() => {
    // TestBed.configureTestingModule({});
    service = TestBed.inject(Library);
  });

  it('check initial book count', () => {
    expect(service.availableBooks).toBe(50);
  });

  it('add books', ()=>{
    service.addBooks(10);
    expect(service.availableBooks).toBe(60);
  })

  it('borrow books', ()=>{
    service.borrowBooks(5);
    expect(service.availableBooks).toBe(45);
  })

  it('reject overdraw', ()=>{
    service.borrowBooks(60);
    expect(service.availableBooks).toBe(50);
  })

  it('borrow and return books', ()=>{
    service.borrowBooks(10);
    service.returnBooks(5);
    expect(service.availableBooks).toBe(45);
  })

  it('check availability of books underlimit', ()=>{
    expect(service.isAvailable(20)).toBe(true);
  })

  it('check availability of books overlimit', ()=>{
    expect(service.isAvailable(100)).toBe(false);
  })

  it('should reject adding negative quantity', ()=>{
    service.addBooks(-2);
    expect(service.availableBooks).toBe(50);
  })
});
