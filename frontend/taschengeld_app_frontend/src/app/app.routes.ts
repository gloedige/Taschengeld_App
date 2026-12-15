import { Routes } from '@angular/router';
import { PocketMoneyDashboard} from './features/pocket-money-dashboard/pocket-money-dashboard'

export const routes: Routes = [
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    { path: 'dashboard', component: PocketMoneyDashboard }
];
