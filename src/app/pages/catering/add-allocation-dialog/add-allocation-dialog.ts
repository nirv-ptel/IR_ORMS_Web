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
  selector: 'app-add-allocation-dialog',
  standalone: true,
  providers: [provideNativeDateAdapter()],
  imports: [CommonModule, FormsModule, MatInputModule, MatFormFieldModule, MatSelectModule,
    MatCheckboxModule, MatRadioModule, MatTabsModule, MatTableModule, MatPaginatorModule,
    MatButtonModule, MatDialogModule, MatMenuModule, MatSlideToggleModule,
    MatDatepickerModule, MatNativeDateModule],
  templateUrl: './add-allocation-dialog.html',
  styleUrls: ['./add-allocation-dialog.scss']
})
export class AddAllocationDialogComponent {
  isEdit = false;
  newAllocation = {
    customerId: '', unitId: '',
    allocationDate: null as Date | null,
    commencementDate: null as Date | null
  };

  constructor(
    public dialogRef: MatDialogRef<AddAllocationDialogComponent>,
    @Optional() @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    if (data) {
      this.isEdit = true;
      this.newAllocation = { ...data };
    }
  }

  save() { this.dialogRef.close(this.newAllocation); }
  close() { this.dialogRef.close(); }
}
