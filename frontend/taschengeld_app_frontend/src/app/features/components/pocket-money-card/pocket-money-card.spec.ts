import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PocketMoneyCard } from './pocket-money-card';

describe('PocketMoneyCard', () => {
  let component: PocketMoneyCard;
  let fixture: ComponentFixture<PocketMoneyCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PocketMoneyCard],
    }).compileComponents();

    fixture = TestBed.createComponent(PocketMoneyCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
