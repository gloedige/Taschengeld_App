import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PocketMoneyDashboard } from './pocket-money-dashboard';

describe('PocketMoneyDashboard', () => {
  let component: PocketMoneyDashboard;
  let fixture: ComponentFixture<PocketMoneyDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PocketMoneyDashboard],
    }).compileComponents();

    fixture = TestBed.createComponent(PocketMoneyDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
