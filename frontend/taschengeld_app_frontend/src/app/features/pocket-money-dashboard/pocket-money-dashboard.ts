import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { LastUpdatedService } from '../services/last-updated-service';

@Component({
  imports: [DatePipe],
  selector: 'app-pocket-money-dashboard',
  styleUrl: './pocket-money-dashboard.scss',
  templateUrl: './pocket-money-dashboard.html',
})
export class PocketMoneyDashboard {
  lastUpdateOrNewBooking = new LastUpdatedService().lastUpdateOrNewBooking;
  childrenCount = 2; // TODO: Replace with dynamic children count from service
}
