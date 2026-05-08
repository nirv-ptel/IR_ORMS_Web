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

@Component({
  selector: 'app-add-coaching-dialog',
  standalone: true,
  providers: [provideNativeDateAdapter()],
  imports: [CommonModule, FormsModule, MatInputModule, MatFormFieldModule,
    MatSelectModule, MatButtonModule, MatDialogModule, MatDatepickerModule, MatNativeDateModule],
  templateUrl: './add-coaching-dialog.html',
  styleUrls: ['./add-coaching-dialog.scss']
})
export class AddCoachingDialogComponent {
  isEdit = false;
  newCoaching = {
    name: '', station: '', date: '',
    unresPass: null as number | null, unresEarn: null as number | null,
    resPass: null as number | null,  resEarn: null as number | null
  };

  constructor(
    public dialogRef: MatDialogRef<AddCoachingDialogComponent>,
    @Optional() @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    if (data) {
      this.isEdit = true;
      this.newCoaching = { ...data };
    }
  }

  save() { this.dialogRef.close(this.newCoaching); }
  close() { this.dialogRef.close(); }
}
