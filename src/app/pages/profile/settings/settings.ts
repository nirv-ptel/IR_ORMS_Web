import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTabsModule } from '@angular/material/tabs';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { EditTargetDialogComponent } from './edit-target-dialog/edit-target-dialog';
import { AddStationDialogComponent } from './add-station-dialog/add-station-dialog';

import { MockDataService } from '../../../services/mock-data.service';
import { CrudService } from '../../../services/crud.service';
import { PaginationService, PaginationState } from '../../../services/pagination.service';
import { PaginationComponent } from '../../../components/pagination/pagination.component';
import { RevenueTarget, StationInfo } from '../../../models/settings.model';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTabsModule,
    MatDialogModule,
    PaginationComponent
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
export class SettingsComponent implements OnInit {
  constructor(
    private dialog: MatDialog,
    private mockDataService: MockDataService
  ) { }

  targets: RevenueTarget[] = [];
  stations: StationInfo[] = [];

  targetsPagination: PaginationState | null = null;
  stationsPagination: PaginationState | null = null;

  private targetsCrud = new CrudService<RevenueTarget>();
  private stationsCrud = new CrudService<StationInfo>();
  private targetsPagination$ = new PaginationService<RevenueTarget>();
  private stationsPagination$ = new PaginationService<StationInfo>();

  ngOnInit(): void {
    const mockTargets = this.mockDataService.getRevenueTargets();
    const mockStations = this.mockDataService.getStations();

    this.targetsCrud.initializeData(mockTargets);
    this.stationsCrud.initializeData(mockStations);

    this.targetsPagination$.initialize(mockTargets, 8);
    this.stationsPagination$.initialize(mockStations, 8);

    this.targetsCrud.getData$().subscribe(data => this.targetsPagination$.updateData(data));
    this.stationsCrud.getData$().subscribe(data => this.stationsPagination$.updateData(data));

    this.targetsPagination$.getPaginatedData$().subscribe(result => {
      this.targets = result.data;
      this.targetsPagination = result.pagination;
    });
    this.stationsPagination$.getPaginatedData$().subscribe(result => {
      this.stations = result.data;
      this.stationsPagination = result.pagination;
    });
  }

  onTargetsPageChange(page: number) { this.targetsPagination$.goToPage(page); }
  onTargetsPageSizeChange(size: number) { this.targetsPagination$.setPageSize(size); }
  onStationsPageChange(page: number) { this.stationsPagination$.goToPage(page); }
  onStationsPageSizeChange(size: number) { this.stationsPagination$.setPageSize(size); }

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
    }).afterClosed().subscribe(r => { if (r) this.stationsCrud.add(r); });
  }

}
