import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface PaginationState {
  currentPage: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

export interface PaginationResult<T> {
  data: T[];
  pagination: PaginationState;
}

@Injectable({
  providedIn: 'root'
})
export class PaginationService<T> {
  private pageSize$ = new BehaviorSubject<number>(10);
  private currentPage$ = new BehaviorSubject<number>(1);
  private allData$ = new BehaviorSubject<T[]>([]);

  constructor() {}

  /**
   * Initialize pagination with data
   */
  initialize(data: T[], pageSize: number = 10): void {
    this.allData$.next([...data]);
    this.pageSize$.next(pageSize);
    this.resetPage();
  }

  /**
   * Get paginated data with state info
   */
  getPaginatedData$(): Observable<PaginationResult<T>> {
    return this.allData$.pipe(
      map(allData => {
        const pageSize = this.pageSize$.value;
        const currentPage = this.currentPage$.value;
        const totalItems = allData.length;
        const totalPages = Math.ceil(totalItems / pageSize);

        // Ensure current page is valid
        if (currentPage > totalPages && totalPages > 0) {
          this.currentPage$.next(totalPages);
        }

        const startIndex = (currentPage - 1) * pageSize;
        const endIndex = Math.min(startIndex + pageSize, totalItems);
        const paginatedData = allData.slice(startIndex, endIndex);

        return {
          data: paginatedData,
          pagination: {
            currentPage: Math.max(1, currentPage),
            pageSize,
            totalItems,
            totalPages: Math.max(1, totalPages)
          }
        };
      })
    );
  }

  /**
   * Get pagination state only (without data)
   */
  getPaginationState$(): Observable<PaginationState> {
    return this.allData$.pipe(
      map(allData => {
        const pageSize = this.pageSize$.value;
        const currentPage = this.currentPage$.value;
        const totalItems = allData.length;
        const totalPages = Math.ceil(totalItems / pageSize);

        return {
          currentPage: Math.max(1, currentPage),
          pageSize,
          totalItems,
          totalPages: Math.max(1, totalPages)
        };
      })
    );
  }

  /**
   * Set page size and reset to page 1
   */
  setPageSize(size: number): void {
    this.pageSize$.next(size);
    this.resetPage();
  }

  /**
   * Go to specific page
   */
  goToPage(page: number): void {
    const totalPages = Math.ceil(this.allData$.value.length / this.pageSize$.value);
    if (page >= 1 && page <= Math.max(1, totalPages)) {
      this.currentPage$.next(page);
    }
  }

  /**
   * Go to next page
   */
  nextPage(): void {
    const totalPages = Math.ceil(this.allData$.value.length / this.pageSize$.value);
    if (this.currentPage$.value < totalPages) {
      this.currentPage$.next(this.currentPage$.value + 1);
    }
  }

  /**
   * Go to previous page
   */
  previousPage(): void {
    if (this.currentPage$.value > 1) {
      this.currentPage$.next(this.currentPage$.value - 1);
    }
  }

  /**
   * Reset to first page
   */
  resetPage(): void {
    this.currentPage$.next(1);
  }

  /**
   * Update all data
   */
  updateData(newData: T[]): void {
    this.allData$.next([...newData]);
    this.resetPage();
  }

  /**
   * Add item and update data
   */
  addItem(item: T): void {
    const current = this.allData$.value;
    this.allData$.next([...current, item]);
  }

  /**
   * Delete item by index from original data
   */
  deleteItem(index: number): void {
    const current = this.allData$.value;
    if (index >= 0 && index < current.length) {
      current.splice(index, 1);
      this.allData$.next([...current]);
      this.resetPage();
    }
  }

  /**
   * Update item at index
   */
  updateItem(index: number, item: T): void {
    const current = this.allData$.value;
    if (index >= 0 && index < current.length) {
      current[index] = item;
      this.allData$.next([...current]);
    }
  }

  /**
   * Get current pagination state synchronously
   */
  getCurrentState(): PaginationState {
    const allData = this.allData$.value;
    const pageSize = this.pageSize$.value;
    const currentPage = this.currentPage$.value;
    const totalItems = allData.length;
    const totalPages = Math.ceil(totalItems / pageSize);

    return {
      currentPage: Math.max(1, currentPage),
      pageSize,
      totalItems,
      totalPages: Math.max(1, totalPages)
    };
  }

  /**
   * Get all data
   */
  getAllData(): T[] {
    return this.allData$.value;
  }

  /**
   * Get page size
   */
  getPageSize(): number {
    return this.pageSize$.value;
  }

  /**
   * Get current page
   */
  getCurrentPage(): number {
    return this.currentPage$.value;
  }
}
