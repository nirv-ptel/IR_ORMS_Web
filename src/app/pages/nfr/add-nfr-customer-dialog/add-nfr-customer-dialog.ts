import { CommonModule } from '@angular/common';
import { Component, Inject, Optional } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { NfrContact, NfrCustomer } from '../../../models/nfr.model';

@Component({
  selector: 'app-add-nfr-customer-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, MatInputModule, MatFormFieldModule,
    MatButtonModule, MatDialogModule],
  templateUrl: './add-nfr-customer-dialog.html',
  styleUrls: ['./add-nfr-customer-dialog.scss']
})
export class AddNfrCustomerDialogComponent {
  isEdit = false;
  newCustomer: NfrCustomer = {
    name: '', gstin: '', address: '',
    contacts: [{ contactPerson: '', mobile: '', email: '' }]
  };

  constructor(
    public dialogRef: MatDialogRef<AddNfrCustomerDialogComponent>,
    @Optional() @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    if (data) {
      this.isEdit = true;
      this.newCustomer = { ...data, contacts: data.contacts?.length ? [...data.contacts] : [{ contactPerson: '', mobile: '', email: '' }] };
    }
  }

  addContact() {
    this.newCustomer.contacts.push({ contactPerson: '', mobile: '', email: '' });
  }

  removeContact(index: number) {
    if (this.newCustomer.contacts.length > 1) {
      this.newCustomer.contacts.splice(index, 1);
    }
  }

  save() { this.dialogRef.close(this.newCustomer); }
  close() { this.dialogRef.close(); }
}
