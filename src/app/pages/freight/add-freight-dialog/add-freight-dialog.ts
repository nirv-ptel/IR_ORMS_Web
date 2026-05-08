import { CommonModule } from '@angular/common';
import { Component, Inject, Optional } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatTableModule } from '@angular/material/table';
import { MatTabsModule } from '@angular/material/tabs';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule, provideNativeDateAdapter } from '@angular/material/core';

@Component({
  selector: 'app-add-freight-dialog',
  standalone: true,
  providers: [provideNativeDateAdapter()],
  imports: [CommonModule, FormsModule, MatInputModule, MatFormFieldModule, MatSelectModule,
    MatCheckboxModule, MatRadioModule, MatTabsModule, MatTableModule, MatPaginatorModule,
    MatButtonModule, MatDialogModule, MatMenuModule, MatSlideToggleModule,
    MatDatepickerModule, MatNativeDateModule],
  templateUrl: './add-freight-dialog.html',
  styleUrls: ['./add-freight-dialog.scss']
})
export class AddFreightDialogComponent {
  isEdit = false;
  newFreight = {
    div: '', stationFrom: '', stationTo: '',
    units8whlr: null as number | null, rrNumber: '', rrDate: '',
    invoiceNumber: '', invoiceDate: '',
    cmdtCode: '', cnsrCode: '', cnsgCode: '', frMonthYear: '',
    weightActl: null as number | null, ratePerT: null as number | null,
    distanceCharges: null as number | null, weightCharges: null as number | null,
    basicFreight: null as number | null, totalFreight: null as number | null,
    paymentMode: ''
  };

  constructor(
    public dialogRef: MatDialogRef<AddFreightDialogComponent>,
    @Optional() @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    if (data) {
      this.isEdit = true;
      this.newFreight = { ...data };
    }
  }

  save() { this.dialogRef.close(this.newFreight); }
  close() { this.dialogRef.close(); }
}
