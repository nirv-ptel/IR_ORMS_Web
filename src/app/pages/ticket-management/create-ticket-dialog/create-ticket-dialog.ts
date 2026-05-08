import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule, provideNativeDateAdapter } from '@angular/material/core';

@Component({
  selector: 'app-create-ticket-dialog',
  standalone: true,
  providers: [provideNativeDateAdapter()],
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatIconModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './create-ticket-dialog.html'
})
export class CreateTicketDialogComponent {
  // Matches the performanceData structure in ticket-management.ts:
  // group, staff, design, mobile, wt, wtAmt, ot, otAmt, total, trend, trains
  newTicketEntry = {
    group: '',
    staff: '',
    design: '',
    mobile: '',
    date: null as Date | null,
    wtCount: null as number | null,
    wtAmount: null as number | null,
    otCount: null as number | null,
    otAmount: null as number | null,
    trains: ''
  };

  groups = [
    'NORTH_A1',
    'WEST_B2',
    'EAST_C1',
    'SOUTH_D4',
    'WEST_B3'
  ];

  constructor(public dialogRef: MatDialogRef<CreateTicketDialogComponent>) {}

  get totalAmount(): number {
    return (this.newTicketEntry.wtAmount ?? 0) + (this.newTicketEntry.otAmount ?? 0);
  }

  close(): void {
    this.dialogRef.close();
  }
}
