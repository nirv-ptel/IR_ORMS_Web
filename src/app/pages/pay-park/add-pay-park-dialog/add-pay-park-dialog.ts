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
import { PayParkRecord } from '../../../models/pay-park.model';

@Component({
  selector: 'app-add-pay-park-dialog',
  standalone: true,
  providers: [provideNativeDateAdapter()],
  imports: [CommonModule, FormsModule, MatInputModule, MatFormFieldModule, MatSelectModule,
    MatButtonModule, MatDialogModule, MatDatepickerModule, MatNativeDateModule],
  templateUrl: './add-pay-park-dialog.html',
  styleUrls: ['./add-pay-park-dialog.scss']
})
export class AddPayParkDialogComponent {
  isEdit = false;
  newRecord: PayParkRecord = {
    licenseeName: '', station: '', location: '',
    vehicleCapacity: null, contractStart: '', contractEnd: '',
    annualLicenseFee: null, amountReceived: null, status: 'Active'
  };

  constructor(
    public dialogRef: MatDialogRef<AddPayParkDialogComponent>,
    @Optional() @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    if (data) {
      this.isEdit = true;
      this.newRecord = { ...data };
    }
  }

  save() { this.dialogRef.close(this.newRecord); }
  close() { this.dialogRef.close(); }
}
