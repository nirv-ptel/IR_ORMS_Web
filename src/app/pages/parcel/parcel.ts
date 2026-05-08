import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { AddParcelDialogComponent } from './add-parcel-dialog/add-parcel-dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-parcel',
  standalone: true,
  imports: [CommonModule, FormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatSelectModule],
  templateUrl: './parcel.html',
  styles: [`      
    .parcel-grid { grid-template-columns: 18% 18% 12% 11% 12% 14% 15%; }
    @media screen and (max-width: 1280px) {
      .parcel-grid { grid-template-columns: 280px 250px 180px 160px 180px 180px 180px; }
    }
  `],
})
export class ParcelComponent {

  parcelData = [
    { id: '#PRL-88219', name: 'Electronics Consignment', station: 'Mumbai Central (BCT)', revenue: '₹2,45,000', weight: '1.2 Tonnes', pkgCount: '150 Units', date: 'Oct 24, 2023',  items: 'Non-Perish' },
    { id: '#PRL-88220', name: 'Agricultural Goods',      station: 'Nagpur (NGP)',          revenue: '₹82,400',  weight: '4.5 Tonnes', pkgCount: '80 Bags',   date: 'Oct 23, 2023',  items: 'Perish'     },
    { id: '#PRL-88221', name: 'Auto Spare Parts',        station: 'Chennai Central (MAS)', revenue: '₹1,56,000',weight: '0.8 Tonnes', pkgCount: '220 Pkts',  date: 'Oct 22, 2023',  items: 'Non-Perish' },
    { id: '#PRL-88222', name: 'Textile Shipment',        station: 'Surat (ST)',            revenue: '₹3,12,700',weight: '2.2 Tonnes', pkgCount: '400 Bales', date: 'Oct 21, 2023',  items: 'Luggage'    },
    { id: '#PRL-88223', name: 'Pharmaceutical Goods',    station: 'Ahmedabad (ADI)',        revenue: '₹4,80,000',weight: '0.5 Tonnes', pkgCount: '600 Boxes', date: 'Oct 20, 2023',  items: 'Perish'     },
    { id: '#PRL-88224', name: 'Industrial Equipment',    station: 'Vadodara (BRC)',         revenue: '₹7,25,000',weight: '3.8 Tonnes', pkgCount: '12 Units',  date: 'Oct 19, 2023',  items: 'RMT'        },
  ];
  private nextId = 88225;

  private readonly DIALOG_CONFIG = { width: '600px', panelClass: 'task-dialog-container', backdropClass: 'custom-backdrop' };

  constructor(private dialog: MatDialog) {}

  openModal() {
    this.dialog.open(AddParcelDialogComponent, this.DIALOG_CONFIG)
      .afterClosed().subscribe(r => {
        if (r) {
          this.parcelData.push({
            id: '#PRL-' + this.nextId++,
            name: r.name || 'New Parcel',
            station: r.station || '',
            revenue: r.revenue ? '₹' + r.revenue.toLocaleString('en-IN') : '₹0',
            weight: r.weight ? r.weight + ' Tonnes' : '0 Tonnes',
            pkgCount: r.package ? r.package + ' Units' : '0 Units',
            date: r.date || new Date().toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' }),
            items: r.items || ''
          });
        }
      });
  }

  editParcel(item: any, i: number) {
    this.dialog.open(AddParcelDialogComponent, { ...this.DIALOG_CONFIG, data: { ...item } })
      .afterClosed().subscribe(r => { if (r) this.parcelData[i] = { ...this.parcelData[i], ...r }; });
  }

  deleteParcel(i: number) { this.parcelData.splice(i, 1); }
}
