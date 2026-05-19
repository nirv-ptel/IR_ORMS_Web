import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { AddCoachingDialogComponent } from './add-coaching-dialog/add-coaching-dialog';

import { MockDataService } from '../../services/mock-data.service';
import { CrudService } from '../../services/crud.service';
import { PaginationService, PaginationState } from '../../services/pagination.service';
import { PaginationComponent } from '../../components/pagination/pagination.component';
import { CoachingData } from '../../models/coaching.model';

@Component({
  selector: 'app-coaching',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDialogModule,
    PaginationComponent
  ],
  templateUrl: './coaching.html',
  styles: [`
    .coaching-grid { grid-template-columns: 2fr 1.5fr 1fr 1fr 1fr 1fr 1.5fr 150px; }
    @media screen and (max-width: 1280px) {
      .coaching-grid { grid-template-columns: 250px 200px 150px 150px 150px 150px 150px 150px; }
    }
  `],
})
export class CoachingComponent implements OnInit {

  coachingData: CoachingData[] = [];
  coachingPagination: PaginationState | null = null;

  private readonly DIALOG_CONFIG = { width: '600px', panelClass: 'task-dialog-container', backdropClass: 'custom-backdrop' };

  private coachingCrud = new CrudService<CoachingData>();
  private coachingPagination$ = new PaginationService<CoachingData>();

  constructor(
    private dialog: MatDialog,
    private mockDataService: MockDataService
  ) {}

  ngOnInit(): void {
    this.initializeData();
  }

  private initializeData(): void {
    const mockCoachingData = this.mockDataService.getCoachingData();

    this.coachingCrud.initializeData(mockCoachingData);
    this.coachingPagination$.initialize(mockCoachingData, 10);

    this.coachingCrud.getData$().subscribe(data => {
      this.coachingPagination$.updateData(data);
    });

    this.coachingPagination$.getPaginatedData$().subscribe(result => {
      this.coachingData = result.data;
      this.coachingPagination = result.pagination;
    });
  }

  openModal() {
    this.dialog.open(AddCoachingDialogComponent, this.DIALOG_CONFIG)
      .afterClosed().subscribe((r: CoachingData) => { if (r) this.coachingCrud.add(r); });
  }

  editCoaching(item: CoachingData, pageIndex: number) {
    const actualIndex = this.getActualIndex(pageIndex);
    this.dialog.open(AddCoachingDialogComponent, { ...this.DIALOG_CONFIG, data: { ...item } })
      .afterClosed().subscribe((r: CoachingData) => { if (r) this.coachingCrud.updateByIndex(actualIndex, r); });
  }

  deleteCoaching(pageIndex: number) {
    const actualIndex = this.getActualIndex(pageIndex);
    this.coachingCrud.deleteByIndex(actualIndex);
  }

  onPageChange(page: number) {
    this.coachingPagination$.goToPage(page);
  }

  onPageSizeChange(size: number) {
    this.coachingPagination$.setPageSize(size);
  }

  private getActualIndex(pageIndex: number): number {
    if (!this.coachingPagination) return pageIndex;
    return (this.coachingPagination.currentPage - 1) * this.coachingPagination.pageSize + pageIndex;
  }
}
