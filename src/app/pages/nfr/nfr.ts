import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';
import { AddBiddingDialogComponent } from './add-bidding-dialog/add-bidding-dialog';
import { AddRevenueDialogComponent } from './add-revenue-dialog/add-revenue-dialog';
import { AddNfrCustomerDialogComponent } from './add-nfr-customer-dialog/add-nfr-customer-dialog';

import { MockDataService } from '../../services/mock-data.service';
import { CrudService } from '../../services/crud.service';
import { PaginationService, PaginationState } from '../../services/pagination.service';
import { PaginationComponent } from '../../components/pagination/pagination.component';
import { BiddingPosition, McrRevenue, NfrCustomer } from '../../models/nfr.model';

@Component({
  selector: 'app-nfr',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule,
    MatTabsModule,
    MatDialogModule,
    PaginationComponent
  ],
  templateUrl: './nfr.html',
  styles: [
    `
      .bidding-grid { grid-template-columns: 1.5fr 1.5fr 1fr 1fr 1fr 1fr 150px; }
      .revenue-grid { grid-template-columns: 1.5fr 1.3fr 1fr 1fr 1fr 1fr 150px; }
      .nfr-customer-grid { grid-template-columns: 1.5fr 1.3fr 1.5fr 1fr 1fr 150px; }
      @media screen and (max-width: 1280px) {
        .bidding-grid { grid-template-columns: 250px 220px 180px 150px 180px 180px 150px; }
        .revenue-grid { grid-template-columns: 250px 200px 180px 180px 180px 150px 150px; }
        .nfr-customer-grid { grid-template-columns: 250px 200px 250px 180px 180px 150px; }
      }
    `,
  ],
  styleUrls: ['./nfr.scss']
})
export class NfrComponent implements OnInit {

  biddingPositions: BiddingPosition[] = [];
  revenueEntries: McrRevenue[] = [];
  customers: NfrCustomer[] = [];

  biddingPagination: PaginationState | null = null;
  revenuePagination: PaginationState | null = null;
  customerPagination: PaginationState | null = null;

  private readonly DIALOG_CONFIG = { width: '600px', panelClass: 'custom-dialog-container', backdropClass: 'custom-backdrop' };
  private readonly WIDE_DIALOG_CONFIG = { minWidth: '820px', panelClass: 'custom-dialog-container', backdropClass: 'custom-backdrop' };

  private biddingCrud = new CrudService<BiddingPosition>();
  private revenueCrud = new CrudService<McrRevenue>();
  private customerCrud = new CrudService<NfrCustomer>();

  private biddingPagination$ = new PaginationService<BiddingPosition>();
  private revenuePagination$ = new PaginationService<McrRevenue>();
  private customerPagination$ = new PaginationService<NfrCustomer>();

  constructor(
    private dialog: MatDialog,
    private mockDataService: MockDataService
  ) {}

  ngOnInit(): void {
    this.initializeData();
  }

  private initializeData(): void {
    const mockBidding = this.mockDataService.getNfrBiddingPositions();
    const mockRevenue = this.mockDataService.getNfrRevenue();
    const mockCustomers = this.mockDataService.getNfrCustomers();

    this.biddingCrud.initializeData(mockBidding);
    this.revenueCrud.initializeData(mockRevenue);
    this.customerCrud.initializeData(mockCustomers);

    this.biddingPagination$.initialize(mockBidding, 10);
    this.revenuePagination$.initialize(mockRevenue, 10);
    this.customerPagination$.initialize(mockCustomers, 10);

    this.biddingCrud.getData$().subscribe(data => this.biddingPagination$.updateData(data));
    this.revenueCrud.getData$().subscribe(data => this.revenuePagination$.updateData(data));
    this.customerCrud.getData$().subscribe(data => this.customerPagination$.updateData(data));

    this.biddingPagination$.getPaginatedData$().subscribe(result => {
      this.biddingPositions = result.data;
      this.biddingPagination = result.pagination;
    });
    this.revenuePagination$.getPaginatedData$().subscribe(result => {
      this.revenueEntries = result.data;
      this.revenuePagination = result.pagination;
    });
    this.customerPagination$.getPaginatedData$().subscribe(result => {
      this.customers = result.data;
      this.customerPagination = result.pagination;
    });
  }

  // ── Bidding Position CRUD ──────────────────────────────
  openAddBiddingDialog() {
    this.dialog.open(AddBiddingDialogComponent, this.WIDE_DIALOG_CONFIG)
      .afterClosed().subscribe((r: BiddingPosition) => { if (r) this.biddingCrud.add(r); });
  }

  editBidding(item: BiddingPosition, pageIndex: number) {
    const actualIndex = this.getActualIndex('bidding', pageIndex);
    this.dialog.open(AddBiddingDialogComponent, { ...this.WIDE_DIALOG_CONFIG, data: { ...item } })
      .afterClosed().subscribe((r: BiddingPosition) => { if (r) this.biddingCrud.updateByIndex(actualIndex, r); });
  }

  deleteBidding(pageIndex: number) {
    const actualIndex = this.getActualIndex('bidding', pageIndex);
    this.biddingCrud.deleteByIndex(actualIndex);
  }

  onBiddingPageChange(page: number) { this.biddingPagination$.goToPage(page); }
  onBiddingPageSizeChange(size: number) { this.biddingPagination$.setPageSize(size); }

  // ── Revenue CRUD ────────────────────────────────────────
  openAddRevenueDialog() {
    this.dialog.open(AddRevenueDialogComponent, this.DIALOG_CONFIG)
      .afterClosed().subscribe((r: McrRevenue) => { if (r) this.revenueCrud.add(r); });
  }

  editRevenue(item: McrRevenue, pageIndex: number) {
    const actualIndex = this.getActualIndex('revenue', pageIndex);
    this.dialog.open(AddRevenueDialogComponent, { ...this.DIALOG_CONFIG, data: { ...item } })
      .afterClosed().subscribe((r: McrRevenue) => { if (r) this.revenueCrud.updateByIndex(actualIndex, r); });
  }

  deleteRevenue(pageIndex: number) {
    const actualIndex = this.getActualIndex('revenue', pageIndex);
    this.revenueCrud.deleteByIndex(actualIndex);
  }

  onRevenuePageChange(page: number) { this.revenuePagination$.goToPage(page); }
  onRevenuePageSizeChange(size: number) { this.revenuePagination$.setPageSize(size); }

  // ── Customer CRUD ───────────────────────────────────────
  openAddCustomerDialog() {
    this.dialog.open(AddNfrCustomerDialogComponent, this.DIALOG_CONFIG)
      .afterClosed().subscribe((r: NfrCustomer) => { if (r) this.customerCrud.add(r); });
  }

  editCustomer(item: NfrCustomer, pageIndex: number) {
    const actualIndex = this.getActualIndex('customer', pageIndex);
    this.dialog.open(AddNfrCustomerDialogComponent, { ...this.DIALOG_CONFIG, data: { ...item } })
      .afterClosed().subscribe((r: NfrCustomer) => { if (r) this.customerCrud.updateByIndex(actualIndex, r); });
  }

  deleteCustomer(pageIndex: number) {
    const actualIndex = this.getActualIndex('customer', pageIndex);
    this.customerCrud.deleteByIndex(actualIndex);
  }

  onCustomerPageChange(page: number) { this.customerPagination$.goToPage(page); }
  onCustomerPageSizeChange(size: number) { this.customerPagination$.setPageSize(size); }

  // ── Helpers ─────────────────────────────────────────────
  private getActualIndex(type: string, pageIndex: number): number {
    const pagination = this.getPaginationState(type);
    if (!pagination) return pageIndex;
    return (pagination.currentPage - 1) * pagination.pageSize + pageIndex;
  }

  private getPaginationState(type: string): PaginationState | null {
    switch (type) {
      case 'bidding': return this.biddingPagination;
      case 'revenue': return this.revenuePagination;
      case 'customer': return this.customerPagination;
      default: return null;
    }
  }

  statusClass(status: string) {
    const map: any = {
      'On-Going': 'bg-primary-500/15 text-primary-400 border-primary-500/30',
      'Completed': 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
      'Renewed': 'bg-accent-500/15 text-accent-400 border-accent-500/30',
      'Terminated': 'bg-red-500/15 text-red-400 border-red-500/30'
    };
    return map[status] || 'bg-secondary-800 text-secondary-300 border-secondary-700';
  }

  primaryContact(c: NfrCustomer) {
    return c.contacts && c.contacts.length ? c.contacts[0] : { contactPerson: '-', mobile: '-', email: '-' };
  }
}
