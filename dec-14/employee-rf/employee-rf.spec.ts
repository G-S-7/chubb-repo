import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EmployeeRf } from './employee-rf';

describe('EmployeeRf', () => {
  let component: EmployeeRf;
  let fixture: ComponentFixture<EmployeeRf>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeRf],
    }).compileComponents();

    fixture = TestBed.createComponent(EmployeeRf);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
