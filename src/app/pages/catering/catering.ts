import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';
import { AddCustomerDialogComponent } from './add-customer-dialog/add-customer-dialog';
import { AddUnitDialogComponent } from './add-unit-dialog/add-unit-dialog';
import { AddAllocationDialogComponent } from './add-allocation-dialog/add-allocation-dialog';
import { AddPaymentDialogComponent } from './add-payment-dialog/add-payment-dialog';

import { MockDataService } from '../../services/mock-data.service';
import { CrudService } from '../../services/crud.service';
import { PaginationService, PaginationState } from '../../services/pagination.service';
import { PaginationComponent } from '../../components/pagination/pagination.component';
import { Customer, Unit, Allocation, Payment } from '../../models/catering.model';

@Component({
  selector: 'app-catering',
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
  templateUrl: './catering.html',
  styles: [
    `
      .customer-grid { grid-template-columns: 1.5fr 1.5fr 1fr 1fr 1fr 150px; }
      .unit-grid { grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr 1fr 150px; }
      .stall-grid { grid-template-columns: 1.5fr 1.5fr 1fr 1fr 150px; }
      .payment-grid { grid-template-columns: 1.5fr 1fr 1fr 1fr 1fr 150px; }
      @media screen and (max-width: 1280px) {
        .customer-grid { grid-template-columns: 250px 200px 200px 200px 200px 150px; }
        .unit-grid { grid-template-columns: 250px 200px 200px 200px 200px 200px 200px 150px; }
        .stall-grid { grid-template-columns: 250px 200px 200px 200px 150px; }
        .payment-grid { grid-template-columns: 250px 200px 200px 200px 200px 150px; }
      }
    `,
  ],
  styleUrls: ['./catering.scss']
})
export class CateringComponent implements OnInit {

  // Data arrays for display (will hold paginated data)
  customers: Customer[] = [];
  units: Unit[] = [];
  allocations: Allocation[] = [];
  payments: Payment[] = [];

  // Pagination states
  customerPagination: PaginationState | null = null;
  unitPagination: PaginationState | null = null;
  allocationPagination: PaginationState | null = null;
  paymentPagination: PaginationState | null = null;

  private readonly DIALOG_CONFIG = { width: '600px', panelClass: 'custom-dialog-container', backdropClass: 'custom-backdrop' };

  // CRUD Services
  private customerCrud = new CrudService<Customer>();
  private unitCrud = new CrudService<Unit>();
  private allocationCrud = new CrudService<Allocation>();
  private paymentCrud = new CrudService<Payment>();

  // Pagination Services
  private customerPagination$ = new PaginationService<Customer>();
  private unitPagination$ = new PaginationService<Unit>();
  private allocationPagination$ = new PaginationService<Allocation>();
  private paymentPagination$ = new PaginationService<Payment>();

  constructor(
    private dialog: MatDialog,
    private mockDataService: MockDataService
  ) {}

  ngOnInit(): void {
    this.initializeData();
  }

  private initializeData(): void {
    // Initialize CRUD services with mock data
    const mockCustomers = this.mockDataService.getCateringCustomers();
    const mockUnits = this.mockDataService.getCateringUnits();
    const mockAllocations = this.mockDataService.getCateringAllocations();
    const mockPayments = this.mockDataService.getCateringPayments();

    this.customerCrud.initializeData(mockCustomers);
    this.unitCrud.initializeData(mockUnits);
    this.allocationCrud.initializeData(mockAllocations);
    this.paymentCrud.initializeData(mockPayments);

    // Initialize Pagination services with page size of 10
    this.customerPagination$.initialize(mockCustomers, 10);
    this.unitPagination$.initialize(mockUnits, 10);
    this.allocationPagination$.initialize(mockAllocations, 10);
    this.paymentPagination$.initialize(mockPayments, 10);

    // Subscribe to CRUD data changes and update pagination
    this.customerCrud.getData$().subscribe(data => {
      this.customerPagination$.updateData(data);
    });
    this.unitCrud.getData$().subscribe(data => {
      this.unitPagination$.updateData(data);
    });
    this.allocationCrud.getData$().subscribe(data => {
      this.allocationPagination$.updateData(data);
    });
    this.paymentCrud.getData$().subscribe(data => {
      this.paymentPagination$.updateData(data);
    });

    // Subscribe to paginated data
    this.customerPagination$.getPaginatedData$().subscribe(result => {
      this.customers = result.data;
      this.customerPagination = result.pagination;
    });
    this.unitPagination$.getPaginatedData$().subscribe(result => {
      this.units = result.data;
      this.unitPagination = result.pagination;
    });
    this.allocationPagination$.getPaginatedData$().subscribe(result => {
      this.allocations = result.data;
      this.allocationPagination = result.pagination;
    });
    this.paymentPagination$.getPaginatedData$().subscribe(result => {
      this.payments = result.data;
      this.paymentPagination = result.pagination;
    });
  }

  // ── Customers CRUD ────────────────────────────────────
  openAddCustomerDialog() {
    this.dialog.open(AddCustomerDialogComponent, this.DIALOG_CONFIG)
      .afterClosed().subscribe((r: Customer) => { if (r) this.customerCrud.add(r); });
  }

  editCustomer(item: Customer, pageIndex: number) {
    // Calculate the actual index in the full data array
    const actualIndex = this.getActualIndex('customer', pageIndex);
    this.dialog.open(AddCustomerDialogComponent, { ...this.DIALOG_CONFIG, data: { ...item } })
      .afterClosed().subscribe((r: Customer) => { if (r) this.customerCrud.updateByIndex(actualIndex, r); });
  }

  deleteCustomer(pageIndex: number) {
    const actualIndex = this.getActualIndex('customer', pageIndex);
    this.customerCrud.deleteByIndex(actualIndex);
  }

  onCustomerPageChange(page: number) {
    this.customerPagination$.goToPage(page);
  }

  onCustomerPageSizeChange(size: number) {
    this.customerPagination$.setPageSize(size);
  }

  // ── Units CRUD ────────────────────────────────────────
  openAddUnitDialog() {
    this.dialog.open(AddUnitDialogComponent, { ...this.DIALOG_CONFIG, panelClass: 'unit-dialog-container' })
      .afterClosed().subscribe((r: Unit) => { if (r) this.unitCrud.add(r); });
  }

  editUnit(item: Unit, pageIndex: number) {
    const actualIndex = this.getActualIndex('unit', pageIndex);
    this.dialog.open(AddUnitDialogComponent, { ...this.DIALOG_CONFIG, panelClass: 'unit-dialog-container', data: { ...item } })
      .afterClosed().subscribe((r: Unit) => { if (r) this.unitCrud.updateByIndex(actualIndex, r); });
  }

  deleteUnit(pageIndex: number) {
    const actualIndex = this.getActualIndex('unit', pageIndex);
    this.unitCrud.deleteByIndex(actualIndex);
  }

  onUnitPageChange(page: number) {
    this.unitPagination$.goToPage(page);
  }

  onUnitPageSizeChange(size: number) {
    this.unitPagination$.setPageSize(size);
  }

  // ── Allocations CRUD ──────────────────────────────────
  openAddAllocationDialog() {
    this.dialog.open(AddAllocationDialogComponent, { ...this.DIALOG_CONFIG, panelClass: 'allocation-dialog-container' })
      .afterClosed().subscribe((r: Allocation) => { if (r) this.allocationCrud.add(r); });
  }

  editAllocation(item: Allocation, pageIndex: number) {
    const actualIndex = this.getActualIndex('allocation', pageIndex);
    this.dialog.open(AddAllocationDialogComponent, { ...this.DIALOG_CONFIG, panelClass: 'allocation-dialog-container', data: { ...item } })
      .afterClosed().subscribe((r: Allocation) => { if (r) this.allocationCrud.updateByIndex(actualIndex, r); });
  }

  deleteAllocation(pageIndex: number) {
    const actualIndex = this.getActualIndex('allocation', pageIndex);
    this.allocationCrud.deleteByIndex(actualIndex);
  }

  onAllocationPageChange(page: number) {
    this.allocationPagination$.goToPage(page);
  }

  onAllocationPageSizeChange(size: number) {
    this.allocationPagination$.setPageSize(size);
  }

  // ── Payments CRUD ─────────────────────────────────────
  openAddPaymentDialog() {
    this.dialog.open(AddPaymentDialogComponent, { ...this.DIALOG_CONFIG, panelClass: 'payment-dialog-container' })
      .afterClosed().subscribe((r: Payment) => { if (r) this.paymentCrud.add(r); });
  }

  editPayment(item: Payment, pageIndex: number) {
    const actualIndex = this.getActualIndex('payment', pageIndex);
    this.dialog.open(AddPaymentDialogComponent, { ...this.DIALOG_CONFIG, panelClass: 'payment-dialog-container', data: { ...item } })
      .afterClosed().subscribe((r: Payment) => { if (r) this.paymentCrud.updateByIndex(actualIndex, r); });
  }

  deletePayment(pageIndex: number) {
    const actualIndex = this.getActualIndex('payment', pageIndex);
    this.paymentCrud.deleteByIndex(actualIndex);
  }

  onPaymentPageChange(page: number) {
    this.paymentPagination$.goToPage(page);
  }

  onPaymentPageSizeChange(size: number) {
    this.paymentPagination$.setPageSize(size);
  }

  // ── Helper methods ────────────────────────────────────
  private getActualIndex(type: string, pageIndex: number): number {
    const pagination = this.getPaginationState(type);
    if (!pagination) return pageIndex;
    return (pagination.currentPage - 1) * pagination.pageSize + pageIndex;
  }

  private getPaginationState(type: string): PaginationState | null {
    switch (type) {
      case 'customer': return this.customerPagination;
      case 'unit': return this.unitPagination;
      case 'allocation': return this.allocationPagination;
      case 'payment': return this.paymentPagination;
      default: return null;
    }
  }

  initials(name: string) { return name.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase(); }

  firmColor(type: string) {
    const map: any = { Corporate: 'primary', Private: 'purple', Individual: 'emerald', Government: 'amber' };
    return map[type] || 'secondary';
  }
}
