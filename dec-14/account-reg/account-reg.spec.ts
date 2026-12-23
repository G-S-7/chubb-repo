import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AccountReg } from './account-reg';

describe('AccountReg', () => {
  let component: AccountReg;
  let fixture: ComponentFixture<AccountReg>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountReg],
    }).compileComponents();

    fixture = TestBed.createComponent(AccountReg);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
