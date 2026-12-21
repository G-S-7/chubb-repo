import { TestBed } from '@angular/core/testing';
import { Payroll } from './payroll';
import { Salary } from '../salary';
import { describe, it, expect, vi } from 'vitest';

describe('Payroll Component', () => {

  it('should calculate annual salary using mock service', () => {
    //confirms that when calculate() runs, 
    // 2- component passes the right input (50000) to calculateAnnualSalary function of the mock service and 
    //1- stores whatever result the service returns (999999) into annualSalary.

     
    const mockSalaryService = {
      calculateAnnualSalary: vi.fn().mockReturnValue(999999)
    };
    
    // 1. Arrange 
    TestBed.configureTestingModule({
      imports: [Payroll],
      providers: [
        {
          provide: Salary,
          useValue: mockSalaryService // The `providers` array accepts a provider object where `provide`
      // specifies the dependency to replace and `useValue` defines the stub
        }
      ]

    });

    const fixture = TestBed.createComponent(Payroll); //TestBed.createComponent() creates an instance of the Banner component, adds a corresponding element to the test-runner DOM, and returns a ComponentFixture.
    const component = fixture.componentInstance; //The ComponentFixture is a test harness for interacting with the created component and its corresponding element. Access the component instance through the fixture.
    
     // 2. Act 
    component.calculate();

     // 3. Assert
    expect(component.annualSalary()).toBe(999999);
    expect(mockSalaryService.calculateAnnualSalary).toHaveBeenCalledWith(50000); 
    //Ensure that a mock function is called with specific arguments.

  });

});