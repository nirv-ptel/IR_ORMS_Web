import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTabsModule } from '@angular/material/tabs';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { EditTargetDialogComponent } from './edit-target-dialog/edit-target-dialog';
import { AddStationDialogComponent } from './add-station-dialog/add-station-dialog';


@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTabsModule,
    MatDialogModule
  ],
  templateUrl: './settings.html',
  styles: [`
    .targets-grid {
      grid-template-columns: 25% 20% 15% 30% 10%;
    }
    .stations-grid {
      grid-template-columns: 25% 25% 40% 10%;
    }
    @media screen and (max-width: 1024px) {
      .targets-grid, .stations-grid {
        grid-template-columns: repeat(5, 200px);
      }
    }
  `]
})

export class SettingsComponent {
  constructor(private dialog: MatDialog) { }


  targets = [
    { category: 'Freight', icon: 'fa-regular fa-box', iconBg: 'bg-blue-500/10 text-blue-400 border-blue-500', val: '₹ 500 Cr', date: 'Oct 12, 2023', perf: 75, perfColor: 'bg-emerald-500' },
    { category: 'Parcel', icon: 'fa-regular fa-truck', iconBg: 'bg-indigo-500/10 text-indigo-400 border-indigo-500', val: '₹ 120 Cr', date: 'Oct 10, 2023', perf: 42, perfColor: 'bg-amber-500' },
    { category: 'Pay & Park', icon: 'fa-solid fa-parking', iconBg: 'bg-amber-500/10 text-amber-500 border-amber-500', val: '₹ 45 Cr', date: 'Oct 05, 2023', perf: 60, perfColor: 'bg-blue-500' },
    { category: 'Catering', icon: 'fa-regular fa-cutlery', iconBg: 'bg-pink-500/10 text-pink-400 border-pink-500', val: '₹ 85 Cr', date: 'Oct 08, 2023', perf: 88, perfColor: 'bg-emerald-500' },
    { category: 'Coaching', icon: 'fa-regular fa-users', iconBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500', val: '₹ 210 Cr', date: 'Oct 11, 2023', perf: 54, perfColor: 'bg-blue-500' },
  ];

  stations = [
    { code: 'ADI', city: 'Ahmedabad', state: 'Gujarat' },
    { code: 'ST', city: 'Surat', state: 'Gujarat' },
    { code: 'BRC', city: 'Vadodara', state: 'Gujarat' },
    { code: 'BCT', city: 'Mumbai', state: 'Maharastra' },
    { code: 'BVI', city: 'Borivali', state: 'Maharastra' }
  ];

  openModal(target?: any) {
    this.dialog.open(EditTargetDialogComponent, {
      width: '500px',
      data: { ...target },
      backdropClass: 'custom-backdrop',
      panelClass: 'custom-dialog-container'
    });
  }

  openStationModal() {
    this.dialog.open(AddStationDialogComponent, {
      width: '600px',
      backdropClass: 'custom-backdrop',
      panelClass: 'custom-dialog-container'
    });
  }

}
