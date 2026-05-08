import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTabsModule } from '@angular/material/tabs';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { CreateTicketDialogComponent } from './create-ticket-dialog/create-ticket-dialog';
import { GroupDialogComponent } from './group-dialog/group-dialog';

@Component({
  selector: 'app-ticket-management',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTabsModule,
    MatDialogModule
  ],
  templateUrl: './ticket-management.html',
  styles: [`
    .performance-grid {
      grid-template-columns: 15% 20% 12% 13% 10% 10% 12% 8%;
    }
    .groups-grid {
      grid-template-columns: 25% 20% 20% 12% 13% 10%;
    }
    @media screen and (max-width: 1400px) {
      .performance-grid {
        grid-template-columns: repeat(8, 200px);
      }
      .groups-grid {
        grid-template-columns: repeat(6, 200px);
      }
    }
  `]
})
export class TicketManagementComponent {
  constructor(private dialog: MatDialog) { }

  groups = [
    { name: 'Group I', subtitle: 'Central Operations', station: 'Mumbai CSMT', cluster: 'Cluster A', createdBy: 'Rajesh Khanna', staffCount: '42 Personnel', status: 'ACTIVE' },
    { name: 'Group II', subtitle: 'Regional Logistics', station: 'Pune Jn', cluster: 'Cluster B', createdBy: 'Ananya Sharma', staffCount: '35 Personnel', status: 'ACTIVE' },
    { name: 'Group III', subtitle: 'Secondary Support', station: 'Nagpur Main', cluster: 'Cluster D', createdBy: 'Vikram Malhotra', staffCount: '28 Personnel', status: 'STANDBY' },
    { name: 'Group IV', subtitle: 'Regional Operations', station: 'Surat', cluster: 'Cluster C', createdBy: 'Raju Thakore', staffCount: '31 Personnel', status: 'ACTIVE' },
    { name: 'Group V', subtitle: 'Night Vigilance', station: 'Ahmedabad Jn', cluster: 'Cluster A', createdBy: 'Hitesh Thakore', staffCount: '22 Personnel', status: 'ACTIVE' },
  ];

  performanceData = [
    { group: 'NORTH_A1', staff: 'Rajesh Kumar', design: 'CTI', mobile: '9876543210', wt: '45', wtAmt: '₹12,500', ot: '122', otAmt: '₹45,200', total: '₹57,700', trend: '+8.2%', trains: 12 },
    { group: 'WEST_B2', staff: 'Amit Sharma', design: 'TTE', mobile: '9822334455', wt: '28', wtAmt: '₹8,400', ot: '95', otAmt: '₹32,150', total: '₹40,550', trend: '+5.4%', trains: 8 },
    { group: 'EAST_C1', staff: 'Suman Gupta', design: 'Sr. TTE', mobile: '9766554411', wt: '62', wtAmt: '₹18,900', ot: '156', otAmt: '₹62,000', total: '₹80,900', trend: '+12.1%', trains: 15 },
    { group: 'SOUTH_D4', staff: 'Vijay Pratap', design: 'TTE', mobile: '9111223344', wt: '12', wtAmt: '₹3,200', ot: '44', otAmt: '₹15,800', total: '₹19,000', trend: '-2.3%', trains: 4 },
    { group: 'WEST_B3', staff: 'Harsh Patel', design: 'Dy. CTI', mobile: '9898982211', wt: '34', wtAmt: '₹10,200', ot: '78', otAmt: '₹28,600', total: '₹38,800', trend: '+4.1%', trains: 9 }
  ];

  openTicketModal() {
    this.dialog.open(CreateTicketDialogComponent, {
      minWidth: '768px',
      backdropClass: 'custom-backdrop',
      panelClass: 'custom-dialog-container'
    });
  }

  openGroupModal(group?: any) {
    this.dialog.open(GroupDialogComponent, {
      minWidth: '768px',
      data: { group },
      backdropClass: 'custom-backdrop',
      panelClass: 'custom-dialog-container'
    });
  }
}
