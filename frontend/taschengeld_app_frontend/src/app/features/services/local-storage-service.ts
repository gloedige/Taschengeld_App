
export class LocalStorageService {
    getLastUpdatedDateFromLocalStorage(): Date {
        const dateStr = localStorage.getItem('lastUpdateDate');
        const today = new Date(Date.UTC(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()));
        if (!dateStr) {
            return today;
        }
        const dateFormatted = new Date(Date.UTC(new Date(dateStr).getFullYear(), new Date(dateStr).getMonth(), new Date(dateStr ).getDate()));
        return dateFormatted;
    }

    setLastUpdatedDateToLocalStorage(date: Date): void {
        localStorage.setItem('lastUpdateDate', date.toISOString());
    }
}