import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AddFreightDialogComponent } from './add-freight-dialog/add-freight-dialog';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

import { MockDataService } from '../../services/mock-data.service';
import { CrudService } from '../../services/crud.service';
import { PaginationService, PaginationState } from '../../services/pagination.service';
import { PaginationComponent } from '../../components/pagination/pagination.component';
import { FreightData } from '../../models/freight.model';

@Component({
  selector: 'app-freight',
  standalone: true,
  imports: [CommonModule, FormsModule, MatDialogModule, PaginationComponent],
  styles: [`
    .freight-grid { grid-template-columns: 1fr 1fr 1fr 1.5fr 1fr 1fr 1.5fr 150px; }
    @media screen and (max-width: 1280px) {
      .freight-grid { grid-template-columns: 250px 200px 200px 200px 200px 200px 200px 150px; }
    }
  `],
  templateUrl: './freight.html'
})
export class FreightComponent implements OnInit {

  freightData: FreightData[] = [];
  freightPagination: PaginationState | null = null;

  private readonly DIALOG_CONFIG = { minWidth: '991px', panelClass: 'freight-dialog-container', backdropClass: 'custom-backdrop' };

  private freightCrud = new CrudService<FreightData>();
  private freightPagination$ = new PaginationService<FreightData>();

  constructor(
    private dialog: MatDialog,
    private mockDataService: MockDataService
  ) {}

  ngOnInit(): void {
    this.initializeData();
  }

  private initializeData(): void {
    const mockFreightData = this.mockDataService.getFreightData();

    this.freightCrud.initializeData(mockFreightData);
    this.freightPagination$.initialize(mockFreightData, 10);

    this.freightCrud.getData$().subscribe(data => {
      this.freightPagination$.updateData(data);
    });

    this.freightPagination$.getPaginatedData$().subscribe(result => {
      this.freightData = result.data;
      this.freightPagination = result.pagination;
    });
  }

  openAddFreightDialog() {
    this.dialog.open(AddFreightDialogComponent, this.DIALOG_CONFIG)
      .afterClosed().subscribe((r: FreightData) => { if (r) this.freightCrud.add(r); });
  }

  editFreight(item: FreightData, pageIndex: number) {
    const actualIndex = this.getActualIndex(pageIndex);
    this.dialog.open(AddFreightDialogComponent, { ...this.DIALOG_CONFIG, data: { ...item } })
      .afterClosed().subscribe((r: FreightData) => { if (r) this.freightCrud.updateByIndex(actualIndex, r); });
  }

  deleteFreight(pageIndex: number) {
    const actualIndex = this.getActualIndex(pageIndex);
    this.freightCrud.deleteByIndex(actualIndex);
  }

  onPageChange(page: number) {
    this.freightPagination$.goToPage(page);
  }

  onPageSizeChange(size: number) {
    this.freightPagination$.setPageSize(size);
  }

  private getActualIndex(pageIndex: number): number {
    if (!this.freightPagination) return pageIndex;
    return (this.freightPagination.currentPage - 1) * this.freightPagination.pageSize + pageIndex;
  }
}
