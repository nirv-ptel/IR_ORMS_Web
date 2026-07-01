import { CommonModule } from '@angular/common';
import { Component, Inject, Optional } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule, provideNativeDateAdapter } from '@angular/material/core';
import { McrRevenue } from '../../../models/nfr.model';

@Component({
  selector: 'app-add-revenue-dialog',
  standalone: true,
  providers: [provideNativeDateAdapter()],
  imports: [CommonModule, FormsModule, MatInputModule, MatFormFieldModule, MatSelectModule,
    MatButtonModule, MatDialogModule, MatDatepickerModule, MatNativeDateModule],
  templateUrl: './add-revenue-dialog.html',
  styleUrls: ['./add-revenue-dialog.scss']
})
export class AddRevenueDialogComponent {
  isEdit = false;
  newRevenue: McrRevenue = {
    licenseeName: '', tenderDetail: '', revenueAmount: null, transactionNumber: '',
    paymentDate: '', revenueMonth: '', paymentMode: 'IREPS', accountAllocation: ''
  };

  constructor(
    public dialogRef: MatDialogRef<AddRevenueDialogComponent>,
    @Optional() @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    if (data) {
      this.isEdit = true;
      this.newRevenue = { ...data };
    }
  }

  save() { this.dialogRef.close(this.newRevenue); }
  close() { this.dialogRef.close(); }
}
