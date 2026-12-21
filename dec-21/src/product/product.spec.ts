import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Product } from './product';
import { Discount } from '../discount';

describe('Product', () => {

  let component: Product;
  let fixture: ComponentFixture<Product>;
  let mockDiscountService: {
    getDiscountPercentage: ()=>number
  };
  
  beforeEach(async ()=>{
    mockDiscountService = {
      getDiscountPercentage: ()=>10
    };

    await TestBed.configureTestingModule({
      imports:[Product],
      providers:[
        {
          provide:Discount,
          useValue: mockDiscountService
        }
      ]
    }).compileComponents();
    
    fixture = TestBed.createComponent(Product);
    component = fixture.componentInstance;

  });

  it('should create', ()=>{
    expect(component).toBeTruthy();
  });

  it('should calculate 10% discount', ()=>{
    component.calculateFinalPrice();
    expect(component.price).toBe(1800);
  })

  it('should calculate 25% discount', ()=>{
    mockDiscountService.getDiscountPercentage = ()=>25;
    component.calculateFinalPrice();
    expect(component.price).toBe(1500);
  })

  it('should calculate 0% discount', ()=>{
    mockDiscountService.getDiscountPercentage = ()=>0;
    component.calculateFinalPrice();
    expect(component.price).toBe(2000);
  })

  it('should calculate 50% discount', ()=>{
    mockDiscountService.getDiscountPercentage = ()=>50;
    component.calculateFinalPrice();
    expect(component.price).toBe(1000);
  })

  it('should calculate 100% discount', ()=>{
    mockDiscountService.getDiscountPercentage = ()=>100;
    component.calculateFinalPrice();
    expect(component.price).toBe(0);
  })

});
