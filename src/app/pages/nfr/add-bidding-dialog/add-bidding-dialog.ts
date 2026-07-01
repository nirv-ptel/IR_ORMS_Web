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
import { BiddingPosition } from '../../../models/nfr.model';

@Component({
  selector: 'app-add-bidding-dialog',
  standalone: true,
  providers: [provideNativeDateAdapter()],
  imports: [CommonModule, FormsModule, MatInputModule, MatFormFieldModule, MatSelectModule,
    MatButtonModule, MatDialogModule, MatDatepickerModule, MatNativeDateModule],
  templateUrl: './add-bidding-dialog.html',
  styleUrls: ['./add-bidding-dialog.scss']
})
export class AddBiddingDialogComponent {
  isEdit = false;
  newPosition: BiddingPosition = {
    licenseeName: '', workName: '', revenueDetail: '', station: '', sectionCmi: '', fileNumber: '',
    policy: '', awardedThrough: '', status: 'On-Going', assetCode: '', nitAuctionDate: '', loaDate: '',
    periodYears: null, periodStart: '', expiryDate: '',
    yearlyLicenseFee: null, contractualValue: null, sdAmount: null, expectedRevenue: null, amountReceived: null, outstanding: null,
    areaSqFt: null, rdnUnits: null, contactDetails: '', remarks: ''
  };

  constructor(
    public dialogRef: MatDialogRef<AddBiddingDialogComponent>,
    @Optional() @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    if (data) {
      this.isEdit = true;
      this.newPosition = { ...data };
    }
  }

  save() { this.dialogRef.close(this.newPosition); }
  close() { this.dialogRef.close(); }
}
