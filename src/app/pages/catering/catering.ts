import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';
import { AddCustomerDialogComponent } from './add-customer-dialog/add-customer-dialog';
import { AddUnitDialogComponent } from './add-unit-dialog/add-unit-dialog';
import { AddAllocationDialogComponent } from './add-allocation-dialog/add-allocation-dialog';
import { AddPaymentDialogComponent } from './add-payment-dialog/add-payment-dialog';

@Component({
  selector: 'app-catering',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule,
    MatTabsModule,
    MatDialogModule
  ],
  templateUrl: './catering.html',
  styles: [
    `
      .customer-grid { grid-template-columns: 17% 17% 17% 17% 17% 150px; }
      .unit-grid { grid-template-columns: 12.5% 12.5% 12.5% 12.5% 12.5% 12.5% 12.5% 150px; }
      .stall-grid { grid-template-columns: 21.5% 21.5% 21.5% 21.5% 150px; }
      .payment-grid { grid-template-columns: 17% 17% 17% 17% 17% 150px; }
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
export class CateringComponent {

  // ── Customers ──────────────────────────────────────────
  customers = [
    { name: 'Royal Sky Hospitality',   email: 'client@royalsky.com',   firmType: 'Corporate',   contactNumber: '+91 98765 43210', panNumber: 'ABCDE1234F', gstNumber: '27ABCDE1234F1Z5' },
    { name: 'Modern Events Pvt Ltd',   email: 'info@modernevents.com', firmType: 'Private',     contactNumber: '+91 87654 32109', panNumber: 'XYZPQ5678G', gstNumber: '29XYZPQ5678G1Z3' },
    { name: 'Amit Sharma',             email: 'amit.s@gmail.com',      firmType: 'Individual',  contactNumber: '+91 76543 21098', panNumber: 'PQRST9012H', gstNumber: '27PQRST9012H1Z1' },
    { name: 'Northern Railways Dept.', email: 'procure@nr.gov.in',     firmType: 'Government',  contactNumber: '+91 11 2341 5678', panNumber: 'GOVTD0001A', gstNumber: '07GOVTD0001A1Z9' },
    { name: 'Sunrise Catering Co.',    email: 'ops@sunrisecatering.in',firmType: 'Corporate',   contactNumber: '+91 95678 12345', panNumber: 'LMNOP3456I', gstNumber: '24LMNOP3456I1Z7' },
  ];

  // ── Units ──────────────────────────────────────────────
  units = [
    { unitTagId: 'CU-0812', category1: 'a', category2: 'a', unitType: 'milk',        stationName: 'ADI', platformNumber: '1', annualFee: 120000 },
    { unitTagId: 'CU-0904', category1: 'b', category2: 'a', unitType: 'food',        stationName: 'BRC', platformNumber: '2', annualFee: 250000 },
    { unitTagId: 'CU-1103', category1: 'a', category2: 'b', unitType: 'refreshment', stationName: 'ST',  platformNumber: '3', annualFee: 180000 },
    { unitTagId: 'CU-1305', category1: 'b', category2: 'b', unitType: 'milk',        stationName: 'PNU', platformNumber: '1', annualFee: 95000  },
  ];

  // ── Allocations ────────────────────────────────────────
  allocations = [
    { customerId: 'Royal Sky Hospitality', unitId: 'CU-0812', allocationDate: '2024-04-01', commencementDate: '2024-04-15' },
    { customerId: 'Modern Events Pvt Ltd', unitId: 'CU-0904', allocationDate: '2024-05-01', commencementDate: '2024-05-10' },
    { customerId: 'Amit Sharma',           unitId: 'CU-1103', allocationDate: '2024-06-01', commencementDate: '2024-06-20' },
  ];

  // ── Payments ───────────────────────────────────────────
  payments = [
    { customerId: 'Royal Sky Hospitality', paymentDate: '2024-04-30', quarter: '1', annualFee: 120000, annualToPay: 30000, penaltyDiscount: 0,    comment: 'On time' },
    { customerId: 'Modern Events Pvt Ltd', paymentDate: '2024-07-20', quarter: '2', annualFee: 250000, annualToPay: 62500, penaltyDiscount: 2500,  comment: 'Late penalty applied' },
    { customerId: 'Amit Sharma',           paymentDate: '2024-10-05', quarter: '3', annualFee: 180000, annualToPay: 45000, penaltyDiscount: 0,    comment: '' },
  ];

  private readonly DIALOG_CONFIG = { width: '600px', panelClass: 'custom-dialog-container', backdropClass: 'custom-backdrop' };

  constructor(private dialog: MatDialog) {}

  // ── Customers CRUD ────────────────────────────────────
  openAddCustomerDialog() {
    this.dialog.open(AddCustomerDialogComponent, this.DIALOG_CONFIG)
      .afterClosed().subscribe(r => { if (r) this.customers.push(r); });
  }
  editCustomer(item: any, i: number) {
    this.dialog.open(AddCustomerDialogComponent, { ...this.DIALOG_CONFIG, data: { ...item } })
      .afterClosed().subscribe(r => { if (r) this.customers[i] = r; });
  }
  deleteCustomer(i: number) { this.customers.splice(i, 1); }

  // ── Units CRUD ────────────────────────────────────────
  openAddUnitDialog() {
    this.dialog.open(AddUnitDialogComponent, { ...this.DIALOG_CONFIG, panelClass: 'unit-dialog-container' })
      .afterClosed().subscribe(r => { if (r) this.units.push(r); });
  }
  editUnit(item: any, i: number) {
    this.dialog.open(AddUnitDialogComponent, { ...this.DIALOG_CONFIG, panelClass: 'unit-dialog-container', data: { ...item } })
      .afterClosed().subscribe(r => { if (r) this.units[i] = r; });
  }
  deleteUnit(i: number) { this.units.splice(i, 1); }

  // ── Allocations CRUD ──────────────────────────────────
  openAddAllocationDialog() {
    this.dialog.open(AddAllocationDialogComponent, { ...this.DIALOG_CONFIG, panelClass: 'allocation-dialog-container' })
      .afterClosed().subscribe(r => { if (r) this.allocations.push(r); });
  }
  editAllocation(item: any, i: number) {
    this.dialog.open(AddAllocationDialogComponent, { ...this.DIALOG_CONFIG, panelClass: 'allocation-dialog-container', data: { ...item } })
      .afterClosed().subscribe(r => { if (r) this.allocations[i] = r; });
  }
  deleteAllocation(i: number) { this.allocations.splice(i, 1); }

  // ── Payments CRUD ─────────────────────────────────────
  openAddPaymentDialog() {
    this.dialog.open(AddPaymentDialogComponent, { ...this.DIALOG_CONFIG, panelClass: 'payment-dialog-container' })
      .afterClosed().subscribe(r => { if (r) this.payments.push(r); });
  }
  editPayment(item: any, i: number) {
    this.dialog.open(AddPaymentDialogComponent, { ...this.DIALOG_CONFIG, panelClass: 'payment-dialog-container', data: { ...item } })
      .afterClosed().subscribe(r => { if (r) this.payments[i] = r; });
  }
  deletePayment(i: number) { this.payments.splice(i, 1); }

  initials(name: string) { return name.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase(); }

  firmColor(type: string) {
    const map: any = { Corporate: 'primary', Private: 'purple', Individual: 'emerald', Government: 'amber' };
    return map[type] || 'secondary';
  }
}
