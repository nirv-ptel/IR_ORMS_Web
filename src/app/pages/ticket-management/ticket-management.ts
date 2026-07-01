import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTabsModule } from '@angular/material/tabs';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { CreateTicketDialogComponent } from './create-ticket-dialog/create-ticket-dialog';
import { GroupDialogComponent } from './group-dialog/group-dialog';

import { MockDataService } from '../../services/mock-data.service';
import { CrudService } from '../../services/crud.service';
import { PaginationService, PaginationState } from '../../services/pagination.service';
import { PaginationComponent } from '../../components/pagination/pagination.component';
import { StaffPerformance, StaffGroup } from '../../models/ticket-management.model';

@Component({
  selector: 'app-ticket-management',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTabsModule,
    MatDialogModule,
    PaginationComponent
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
export class TicketManagementComponent implements OnInit {
  constructor(
    private dialog: MatDialog,
    private mockDataService: MockDataService
  ) { }

  performanceData: StaffPerformance[] = [];
  groups: StaffGroup[] = [];

  performancePagination: PaginationState | null = null;
  groupsPagination: PaginationState | null = null;

  private performanceCrud = new CrudService<StaffPerformance>();
  private groupsCrud = new CrudService<StaffGroup>();
  private performancePagination$ = new PaginationService<StaffPerformance>();
  private groupsPagination$ = new PaginationService<StaffGroup>();

  ngOnInit(): void {
    const mockPerformance = this.mockDataService.getStaffPerformance();
    const mockGroups = this.mockDataService.getStaffGroups();

    this.performanceCrud.initializeData(mockPerformance);
    this.groupsCrud.initializeData(mockGroups);

    this.performancePagination$.initialize(mockPerformance, 10);
    this.groupsPagination$.initialize(mockGroups, 8);

    this.performanceCrud.getData$().subscribe(data => this.performancePagination$.updateData(data));
    this.groupsCrud.getData$().subscribe(data => this.groupsPagination$.updateData(data));

    this.performancePagination$.getPaginatedData$().subscribe(result => {
      this.performanceData = result.data;
      this.performancePagination = result.pagination;
    });
    this.groupsPagination$.getPaginatedData$().subscribe(result => {
      this.groups = result.data;
      this.groupsPagination = result.pagination;
    });
  }

  onPerformancePageChange(page: number) { this.performancePagination$.goToPage(page); }
  onPerformancePageSizeChange(size: number) { this.performancePagination$.setPageSize(size); }
  onGroupsPageChange(page: number) { this.groupsPagination$.goToPage(page); }
  onGroupsPageSizeChange(size: number) { this.groupsPagination$.setPageSize(size); }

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
    }).afterClosed().subscribe(r => { if (r) this.groupsCrud.add(r); });
  }
}
