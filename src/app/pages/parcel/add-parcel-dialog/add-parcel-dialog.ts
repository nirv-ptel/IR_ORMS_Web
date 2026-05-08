import { CommonModule } from '@angular/common';
import { Component, Inject, Optional } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule, provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

@Component({
  selector: 'app-add-parcel-dialog',
  standalone: true,
  providers: [provideNativeDateAdapter()],
  imports: [CommonModule, FormsModule, MatInputModule, MatFormFieldModule, MatSelectModule,
    MatButtonModule, MatDialogModule, MatOptionModule, MatDatepickerModule, MatNativeDateModule],
  templateUrl: './add-parcel-dialog.html',
  styleUrls: ['./add-parcel-dialog.scss']
})
export class AddParcelDialogComponent {
  isEdit = false;
  newParcel = {
    name: '', revenue: null as number | null, weight: null as number | null,
    package: null as number | null, date: '', items: '', station: ''
  };

  constructor(
    public dialogRef: MatDialogRef<AddParcelDialogComponent>,
    @Optional() @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    if (data) {
      this.isEdit = true;
      this.newParcel = { ...data };
    }
  }

  save() { this.dialogRef.close(this.newParcel); }
  close() { this.dialogRef.close(); }
}
