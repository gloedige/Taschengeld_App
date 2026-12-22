import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { LastUpdatedService } from '../services/last-updated-service';
import { PocketMoneyCard } from '../components/pocket-money-card/pocket-money-card';

@Component({
  imports: [DatePipe, PocketMoneyCard],
  selector: 'app-pocket-money-dashboard',
  styleUrl: './pocket-money-dashboard.scss',
  templateUrl: './pocket-money-dashboard.html',
})
export class PocketMoneyDashboard {
  lastUpdateOrNewBooking = new LastUpdatedService().lastUpdateOrNewBooking;
  childrenCount = 2; // TODO: Replace with dynamic children count from service
}
