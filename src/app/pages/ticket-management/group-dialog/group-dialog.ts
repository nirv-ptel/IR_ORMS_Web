import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-group-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule
  ],
  templateUrl: './group-dialog.html'
})
export class GroupDialogComponent {
  groupData: any;
  isEditMode: boolean;

  constructor(
    public dialogRef: MatDialogRef<GroupDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.groupData = data.group ? { ...data.group, staffMembers: data.group.staffMembers ? [...data.group.staffMembers] : [{ name: '', designation: '', mobile: '' }] } : {
      name: '',
      subtitle: '',
      station: '',
      cluster: '',
      status: 'ACTIVE',
      staffMembers: [{ name: '', designation: '', mobile: '' }]
    };
    this.isEditMode = !!data.group;
  }

  close(): void {
    this.dialogRef.close();
  }

  addStaffMember() {
    this.groupData.staffMembers.push({ name: '', designation: '', mobile: '' });
  }

  removeStaffMember(index: number) {
    if (this.groupData.staffMembers.length > 1) {
      this.groupData.staffMembers.splice(index, 1);
    }
  }
}
