import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { AddPayParkDialogComponent } from './add-pay-park-dialog/add-pay-park-dialog';

import { MockDataService } from '../../services/mock-data.service';
import { CrudService } from '../../services/crud.service';
import { PaginationService, PaginationState } from '../../services/pagination.service';
import { PaginationComponent } from '../../components/pagination/pagination.component';
import { PayParkRecord } from '../../models/pay-park.model';

@Component({
  selector: 'app-pay-park',
  standalone: true,
  imports: [CommonModule, FormsModule, MatDialogModule, PaginationComponent],
  styles: [`
    .pay-park-grid { grid-template-columns: 1.5fr 1fr 1.3fr 0.8fr 1fr 1fr 1fr 150px; }
    @media screen and (max-width: 1280px) {
      .pay-park-grid { grid-template-columns: 250px 200px 200px 150px 200px 200px 200px 150px; }
    }
  `],
  templateUrl: './pay-park.html'
})
export class PayParkComponent implements OnInit {

  payParkData: PayParkRecord[] = [];
  payParkPagination: PaginationState | null = null;

  private readonly DIALOG_CONFIG = { width: '700px', panelClass: 'custom-dialog-container', backdropClass: 'custom-backdrop' };

  private payParkCrud = new CrudService<PayParkRecord>();
  private payParkPagination$ = new PaginationService<PayParkRecord>();

  constructor(
    private dialog: MatDialog,
    private mockDataService: MockDataService
  ) {}

  ngOnInit(): void {
    this.initializeData();
  }

  private initializeData(): void {
    const mockData = this.mockDataService.getPayParkData();

    this.payParkCrud.initializeData(mockData);
    this.payParkPagination$.initialize(mockData, 10);

    this.payParkCrud.getData$().subscribe(data => {
      this.payParkPagination$.updateData(data);
    });

    this.payParkPagination$.getPaginatedData$().subscribe(result => {
      this.payParkData = result.data;
      this.payParkPagination = result.pagination;
    });
  }

  openAddDialog() {
    this.dialog.open(AddPayParkDialogComponent, this.DIALOG_CONFIG)
      .afterClosed().subscribe((r: PayParkRecord) => { if (r) this.payParkCrud.add(r); });
  }

  editRecord(item: PayParkRecord, pageIndex: number) {
    const actualIndex = this.getActualIndex(pageIndex);
    this.dialog.open(AddPayParkDialogComponent, { ...this.DIALOG_CONFIG, data: { ...item } })
      .afterClosed().subscribe((r: PayParkRecord) => { if (r) this.payParkCrud.updateByIndex(actualIndex, r); });
  }

  deleteRecord(pageIndex: number) {
    const actualIndex = this.getActualIndex(pageIndex);
    this.payParkCrud.deleteByIndex(actualIndex);
  }

  onPageChange(page: number) {
    this.payParkPagination$.goToPage(page);
  }

  onPageSizeChange(size: number) {
    this.payParkPagination$.setPageSize(size);
  }

  statusClass(status: string) {
    const map: any = {
      'Active': 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
      'Under Renewal': 'bg-amber-500/15 text-amber-400 border-amber-500/30',
      'Expired': 'bg-red-500/15 text-red-400 border-red-500/30'
    };
    return map[status] || 'bg-secondary-800 text-secondary-300 border-secondary-700';
  }

  private getActualIndex(pageIndex: number): number {
    if (!this.payParkPagination) return pageIndex;
    return (this.payParkPagination.currentPage - 1) * this.payParkPagination.pageSize + pageIndex;
  }
}
