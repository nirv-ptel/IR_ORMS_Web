import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';
import { PaginationState } from '../../services/pagination.service';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  template: `
    <div class="px-8 py-3 bg-gray-900 flex items-center justify-between border-t border-white/5 text-sm tracking-widest" *ngIf="paginationState">
      <div class="text-secondary-200">
        Showing <span>{{ startIndex + 1 }}</span> to <span>{{ endIndex }}</span> of <span>{{ paginationState.totalItems }}</span> transactions
      </div>
      <div class="flex items-center gap-6">
        <div class="flex items-center gap-3">
          <span class="text-secondary-200">Records per page</span>
          <select [ngModel]="paginationState.pageSize" (ngModelChange)="onPageSizeChange($event)"
            class="bg-secondary-800 border border-secondary-700 rounded-lg px-3 py-1.5 text-secondary-300 focus:outline-none focus:border-primary-500 transition-colors outline-none cursor-pointer">
            <option [ngValue]="10">10</option>
            <option [ngValue]="20">20</option>
            <option [ngValue]="30">30</option>
            <option [ngValue]="40">40</option>
            <option [ngValue]="50">50</option>
          </select>
        </div>
        <div class="flex items-center gap-1.5">
          <button (click)="onPrevious()" [disabled]="!canPrevious()"
            [ngClass]="!canPrevious() ? 'cursor-not-allowed opacity-50' : 'hover:bg-secondary-700'"
            class="w-8 h-8 flex items-center justify-center bg-secondary-800 rounded-lg border border-secondary-700 text-secondary-200 transition-all">
            <i class="fa-regular fa-chevron-left text-sm"></i>
          </button>
          
          <ng-container *ngFor="let page of getPageNumbers()">
            <button *ngIf="page !== -1" (click)="onPageChange(page)"
              class="w-8 h-8 rounded-lg flex items-center justify-center transition-colors border"
              [ngClass]="page === paginationState.currentPage ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/20 border-primary-600 font-bold' : 'bg-secondary-800 text-secondary-400 hover:bg-secondary-700 border-secondary-700'">
              {{ page }}
            </button>
            <span *ngIf="page === -1" class="text-secondary-200 px-1 font-bold">...</span>
          </ng-container>

          <button (click)="onNext()" [disabled]="!canNext()"
            [ngClass]="!canNext() ? 'cursor-not-allowed opacity-50' : 'hover:bg-secondary-700'"
            class="w-8 h-8 flex items-center justify-center bg-secondary-800 rounded-lg border border-secondary-700 text-secondary-200 transition-all">
            <i class="fa-regular fa-chevron-right text-sm"></i>
          </button>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class PaginationComponent implements OnInit {
  @Input() paginationState: PaginationState | null = null;
  @Output() pageChange = new EventEmitter<number>();
  @Output() pageSizeChange = new EventEmitter<number>();

  startIndex: number = 0;
  endIndex: number = 0;

  ngOnInit(): void {
    this.updateIndexes();
  }

  ngOnChanges(): void {
    this.updateIndexes();
  }

  private updateIndexes(): void {
    if (this.paginationState) {
      this.startIndex = (this.paginationState.currentPage - 1) * this.paginationState.pageSize;
      this.endIndex = Math.min(
        this.startIndex + this.paginationState.pageSize,
        this.paginationState.totalItems
      );
    }
  }

  getPageNumbers(): number[] {
    if (!this.paginationState) return [];

    const { currentPage, totalPages } = this.paginationState;
    const pages: number[] = [];
    const maxPagesToShow = 5;

    if (totalPages <= maxPagesToShow) {
      // Show all pages
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Show first page
      pages.push(1);

      // Calculate range around current page
      let startPage = Math.max(2, currentPage - 1);
      let endPage = Math.min(totalPages - 1, currentPage + 1);

      if (startPage > 2) {
        pages.push(-1); // Ellipsis indicator
      }

      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }

      if (endPage < totalPages - 1) {
        pages.push(-1); // Ellipsis indicator
      }

      // Show last page
      pages.push(totalPages);
    }

    return pages.filter((p, i, arr) => p !== -1 || arr[i - 1] !== -1); // Remove consecutive ellipsis
  }

  canPrevious(): boolean {
    return this.paginationState ? this.paginationState.currentPage > 1 : false;
  }

  canNext(): boolean {
    return this.paginationState
      ? this.paginationState.currentPage < this.paginationState.totalPages
      : false;
  }

  onPageChange(page: number): void {
    if (page > 0) {
      this.pageChange.emit(page);
    }
  }

  onPrevious(): void {
    if (this.canPrevious()) {
      this.pageChange.emit(this.paginationState!.currentPage - 1);
    }
  }

  onNext(): void {
    if (this.canNext()) {
      this.pageChange.emit(this.paginationState!.currentPage + 1);
    }
  }

  onPageSizeChange(size: number): void {
    this.pageSizeChange.emit(size);
  }
}
