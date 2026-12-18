import { computed, signal } from '@angular/core';
import { LocalStorageService } from './local-storage-service';

export class LastUpdatedService {
    lastUpdateOrNewBooking = computed(() => this.getLastUpdate());

    private localStorageService = new LocalStorageService();
    private lastUpdateDate = this.localStorageService['getLastUpdatedDateFromLocalStorage']();

    private daysAgoDate(n: number): Date {
        const today = new Date(Date.UTC(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()));
        return new Date(today.setDate(today.getDate() - n));
    }

    getLastUpdate(): string {
        const today = new Date();
        
        if (this.lastUpdateDate >= this.daysAgoDate(0)){
            return "heute"
        }
        if (this.lastUpdateDate >= this.daysAgoDate(1)) {
            return "gestern"
        }
        else {
            const diffTime = Math.abs(today.getTime() - this.lastUpdateDate.getTime());
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            return `vor ${diffDays} Tagen`;
        }
    }
}
   