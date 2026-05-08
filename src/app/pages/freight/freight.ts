import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AddFreightDialogComponent } from './add-freight-dialog/add-freight-dialog';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

@Component({
  selector: 'app-freight',
  standalone: true,
  imports: [CommonModule, FormsModule, MatDialogModule],
  styles: [`      
    .freight-grid { grid-template-columns: 12% 12% 12% 12% 12% 12% 12% 150px; }
    @media screen and (max-width: 1280px) {
      .freight-grid { grid-template-columns: 250px 200px 200px 200px 200px 200px 200px 150px; }
    }
  `],
  templateUrl: './freight.html'
})
export class FreightComponent {

  freightData = [
    { div: 'ADI', stationFrom: 'ADI', stationTo: 'BRC', units8whlr: 42, rrNumber: 'RR-2024-0012', rrDate: '2024-04-05', invoiceNumber: 'INV-4501', invoiceDate: '2024-04-05', cmdtCode: 'COAL', cnsrCode: 'NTPC01', cnsgCode: 'CSGBRC', frMonthYear: 'APR-2024', weightActl: 2800, ratePerT: 820, distanceCharges: 180000, weightCharges: 22960, basicFreight: 202960, totalFreight: 224500, paymentMode: 'online' },
    { div: 'BRC', stationFrom: 'BRC', stationTo: 'ST',  units8whlr: 28, rrNumber: 'RR-2024-0025', rrDate: '2024-04-08', invoiceNumber: 'INV-4502', invoiceDate: '2024-04-08', cmdtCode: 'CEMT', cnsrCode: 'ACC001', cnsgCode: 'CSGST',  frMonthYear: 'APR-2024', weightActl: 1960, ratePerT: 960, distanceCharges: 102000, weightCharges: 18816, basicFreight: 120816, totalFreight: 134000, paymentMode: 'cash'   },
    { div: 'ADI', stationFrom: 'PNU', stationTo: 'ADI', units8whlr: 18, rrNumber: 'RR-2024-0031', rrDate: '2024-04-12', invoiceNumber: 'INV-4503', invoiceDate: '2024-04-12', cmdtCode: 'IRON', cnsrCode: 'SAIL01', cnsgCode: 'CSGADI', frMonthYear: 'APR-2024', weightActl: 1260, ratePerT: 1100, distanceCharges: 63000,  weightCharges: 13860, basicFreight: 76860,  totalFreight: 85200,  paymentMode: 'online' },
    { div: 'ST',  stationFrom: 'ST',  stationTo: 'NGP', units8whlr: 35, rrNumber: 'RR-2024-0044', rrDate: '2024-04-15', invoiceNumber: 'INV-4504', invoiceDate: '2024-04-15', cmdtCode: 'GRIN', cnsrCode: 'FCI001', cnsgCode: 'CSGNGP', frMonthYear: 'APR-2024', weightActl: 2450, ratePerT: 750, distanceCharges: 140000, weightCharges: 18375, basicFreight: 158375, totalFreight: 176000, paymentMode: 'cash'   },
  ];

  private readonly DIALOG_CONFIG = { minWidth: '991px', panelClass: 'freight-dialog-container', backdropClass: 'custom-backdrop' };

  constructor(private dialog: MatDialog) {}

  openAddFreightDialog() {
    this.dialog.open(AddFreightDialogComponent, this.DIALOG_CONFIG)
      .afterClosed().subscribe(r => { if (r) this.freightData.push(r); });
  }

  editFreight(item: any, i: number) {
    this.dialog.open(AddFreightDialogComponent, { ...this.DIALOG_CONFIG, data: { ...item } })
      .afterClosed().subscribe(r => { if (r) this.freightData[i] = r; });
  }

  deleteFreight(i: number) { this.freightData.splice(i, 1); }
}
