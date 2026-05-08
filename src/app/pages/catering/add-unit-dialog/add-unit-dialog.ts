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

@Component({
  selector: 'app-add-unit-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, MatInputModule, MatFormFieldModule, MatSelectModule,
    MatCheckboxModule, MatRadioModule, MatTabsModule, MatTableModule, MatPaginatorModule,
    MatButtonModule, MatDialogModule, MatMenuModule, MatSlideToggleModule],
  templateUrl: './add-unit-dialog.html',
  styleUrls: ['./add-unit-dialog.scss']
})
export class AddUnitDialogComponent {
  isEdit = false;
  newUnit = {
    unitTagId: '', category1: '', category2: '', unitType: '',
    stationName: '', platformNumber: '', annualFee: null as number | null
  };

  constructor(
    public dialogRef: MatDialogRef<AddUnitDialogComponent>,
    @Optional() @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    if (data) {
      this.isEdit = true;
      this.newUnit = { ...data };
    }
  }

  save() { this.dialogRef.close(this.newUnit); }
  close() { this.dialogRef.close(); }
}
