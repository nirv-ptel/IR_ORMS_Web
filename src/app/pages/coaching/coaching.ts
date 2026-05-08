import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { AddCoachingDialogComponent } from './add-coaching-dialog/add-coaching-dialog';

@Component({
  selector: 'app-coaching',
  standalone: true,
  imports: [CommonModule, FormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatDialogModule],
  templateUrl: './coaching.html',
  styles: [`      
    .coaching-grid { grid-template-columns: 20% 12% 10% 10% 10% 12% 11% 15%; }
    @media screen and (max-width: 1280px) {
      .coaching-grid { grid-template-columns: 250px 200px 150px 150px 150px 150px 150px 150px; }
    }
  `],
})
export class CoachingComponent {

  coachingData = [
    { name: 'Rajdhani Exp 12423', station: 'NDLS - GHY', date: '2023-10-24', unresPass: '0',    unresEarn: '₹0',       resPass: '1240', resEarn: '₹4,50,000' },
    { name: 'Jan Shatabdi 12051', station: 'CSMT - MAO', date: '2023-10-23', unresPass: '650',  unresEarn: '₹1,20,000', resPass: '420',  resEarn: '₹2,80,000' },
    { name: 'Garib Rath 12204',   station: 'ASR - SHC',  date: '2023-10-23', unresPass: '0',    unresEarn: '₹0',       resPass: '890',  resEarn: '₹1,15,000' },
    { name: 'Duronto Exp 12214',  station: 'YPR - DEE',  date: '2023-10-22', unresPass: '0',    unresEarn: '₹0',       resPass: '720',  resEarn: '₹3,95,000' },
    { name: 'Shatabdi Exp 12001', station: 'NDLS - BPL', date: '2023-10-21', unresPass: '200',  unresEarn: '₹45,000',  resPass: '560',  resEarn: '₹2,20,000' },
  ];

  private readonly DIALOG_CONFIG = { width: '600px', panelClass: 'task-dialog-container', backdropClass: 'custom-backdrop' };

  constructor(private dialog: MatDialog) {}

  openModal() {
    this.dialog.open(AddCoachingDialogComponent, this.DIALOG_CONFIG)
      .afterClosed().subscribe(r => { if (r) this.coachingData.push(r); });
  }

  editCoaching(item: any, i: number) {
    this.dialog.open(AddCoachingDialogComponent, { ...this.DIALOG_CONFIG, data: { ...item } })
      .afterClosed().subscribe(r => { if (r) this.coachingData[i] = r; });
  }

  deleteCoaching(i: number) { this.coachingData.splice(i, 1); }
}
