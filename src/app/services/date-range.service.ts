import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface DateRange {
  startDate: Date;
  endDate: Date;
  label: string;
}

export interface PredefinedRange {
  label: string;
  value: string;
  getDateRange: () => DateRange;
}

@Injectable({
  providedIn: 'root'
})
export class DateRangeService {
  private dateRange$ = new BehaviorSubject<DateRange>(this.getDefaultRange());

  constructor() {}

  /**
   * Get predefined date ranges
   */
  getPredefinedRanges(): PredefinedRange[] {
    return [
      {
        label: 'Today',
        value: 'today',
        getDateRange: () => {
          const today = new Date();
          return {
            startDate: new Date(today.getFullYear(), today.getMonth(), today.getDate()),
            endDate: new Date(today.getFullYear(), today.getMonth(), today.getDate()),
            label: 'Today'
          };
        }
      },
      {
        label: 'Last 7 Days',
        value: 'last7days',
        getDateRange: () => {
          const endDate = new Date();
          const startDate = new Date();
          startDate.setDate(endDate.getDate() - 7);
          return {
            startDate,
            endDate,
            label: 'Last 7 Days'
          };
        }
      },
      {
        label: 'Last 30 Days',
        value: 'last30days',
        getDateRange: () => {
          const endDate = new Date();
          const startDate = new Date();
          startDate.setDate(endDate.getDate() - 30);
          return {
            startDate,
            endDate,
            label: 'Last 30 Days'
          };
        }
      },
      {
        label: 'This Month',
        value: 'thisMonth',
        getDateRange: () => {
          const now = new Date();
          const startDate = new Date(now.getFullYear(), now.getMonth(), 1);
          const endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);
          return {
            startDate,
            endDate,
            label: 'This Month'
          };
        }
      },
      {
        label: 'Last Month',
        value: 'lastMonth',
        getDateRange: () => {
          const now = new Date();
          const startDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
          const endDate = new Date(now.getFullYear(), now.getMonth(), 0);
          return {
            startDate,
            endDate,
            label: 'Last Month'
          };
        }
      },
      {
        label: 'Last Quarter',
        value: 'lastQuarter',
        getDateRange: () => {
          const now = new Date();
          const currentQuarter = Math.floor(now.getMonth() / 3);
          const previousQuarter = currentQuarter - 1;
          const quarterStart = previousQuarter * 3;
          const quarterEnd = (previousQuarter + 1) * 3;

          const startDate = new Date(now.getFullYear(), quarterStart, 1);
          const endDate = new Date(now.getFullYear(), quarterEnd, 0);
          return {
            startDate,
            endDate,
            label: 'Last Quarter'
          };
        }
      },
      {
        label: 'This Quarter',
        value: 'thisQuarter',
        getDateRange: () => {
          const now = new Date();
          const currentQuarter = Math.floor(now.getMonth() / 3);
          const quarterStart = currentQuarter * 3;
          const quarterEnd = (currentQuarter + 1) * 3;

          const startDate = new Date(now.getFullYear(), quarterStart, 1);
          const endDate = new Date(now.getFullYear(), quarterEnd, 0);
          return {
            startDate,
            endDate,
            label: 'This Quarter'
          };
        }
      },
      {
        label: 'This Year',
        value: 'thisYear',
        getDateRange: () => {
          const now = new Date();
          const startDate = new Date(now.getFullYear(), 0, 1);
          const endDate = new Date(now.getFullYear(), 11, 31);
          return {
            startDate,
            endDate,
            label: 'This Year'
          };
        }
      },
      {
        label: 'Last Year',
        value: 'lastYear',
        getDateRange: () => {
          const now = new Date();
          const lastYear = now.getFullYear() - 1;
          const startDate = new Date(lastYear, 0, 1);
          const endDate = new Date(lastYear, 11, 31);
          return {
            startDate,
            endDate,
            label: 'Last Year'
          };
        }
      }
    ];
  }

  /**
   * Set custom date range
   */
  setDateRange(startDate: Date, endDate: Date): void {
    // Validate dates
    if (startDate > endDate) {
      [startDate, endDate] = [endDate, startDate];
    }

    this.dateRange$.next({
      startDate,
      endDate,
      label: this.formatRangeLabel(startDate, endDate)
    });
  }

  /**
   * Set predefined date range by value
   */
  setPredefinedRange(value: string): void {
    const range = this.getPredefinedRanges().find(r => r.value === value);
    if (range) {
      const dateRange = range.getDateRange();
      this.dateRange$.next(dateRange);
    }
  }

  /**
   * Get current date range
   */
  getDateRange(): DateRange {
    return this.dateRange$.value;
  }

  /**
   * Get date range as observable
   */
  getDateRange$(): Observable<DateRange> {
    return this.dateRange$.asObservable();
  }

  /**
   * Format date range as string label
   */
  private formatRangeLabel(startDate: Date, endDate: Date): string {
    return `${this.formatDate(startDate)} - ${this.formatDate(endDate)}`;
  }

  /**
   * Format date as DD/MM/YYYY
   */
  formatDate(date: Date): string {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  }

  /**
   * Format date as YYYY-MM-DD (for input type="date")
   */
  formatDateForInput(date: Date): string {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${year}-${month}-${day}`;
  }

  /**
   * Parse date from YYYY-MM-DD format
   */
  parseDate(dateString: string): Date {
    return new Date(dateString);
  }

  /**
   * Get number of days in range
   */
  getDayCount(startDate: Date, endDate: Date): number {
    const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays + 1;
  }

  /**
   * Get default range (last 30 days)
   */
  private getDefaultRange(): DateRange {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(endDate.getDate() - 30);
    return {
      startDate,
      endDate,
      label: 'Last 30 Days'
    };
  }

  /**
   * Check if date is in range
   */
  isDateInRange(date: Date, startDate: Date, endDate: Date): boolean {
    return date >= startDate && date <= endDate;
  }

  /**
   * Get month name
   */
  getMonthName(monthIndex: number): string {
    const months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    return months[monthIndex];
  }

  /**
   * Get short month name
   */
  getShortMonthName(monthIndex: number): string {
    const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    return months[monthIndex];
  }
}
