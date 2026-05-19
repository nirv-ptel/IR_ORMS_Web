import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { AddParcelDialogComponent } from './add-parcel-dialog/add-parcel-dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

import { MockDataService } from '../../services/mock-data.service';
import { CrudService } from '../../services/crud.service';
import { PaginationService, PaginationState } from '../../services/pagination.service';
import { PaginationComponent } from '../../components/pagination/pagination.component';
import { ParcelData } from '../../models/parcel.model';

@Component({
  selector: 'app-parcel',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    PaginationComponent
  ],
  templateUrl: './parcel.html',
  styles: [`
    .parcel-grid { grid-template-columns: 2fr 1.5fr 1fr 1fr 1fr 1.5fr 150px; }
    @media screen and (max-width: 1280px) {
      .parcel-grid { grid-template-columns: 280px 250px 180px 160px 180px 180px 180px; }
    }
  `],
})
export class ParcelComponent implements OnInit {

  parcelData: ParcelData[] = [];
  parcelPagination: PaginationState | null = null;
  private nextId = 88225;

  private readonly DIALOG_CONFIG = { width: '600px', panelClass: 'task-dialog-container', backdropClass: 'custom-backdrop' };

  private parcelCrud = new CrudService<ParcelData>();
  private parcelPagination$ = new PaginationService<ParcelData>();

  constructor(
    private dialog: MatDialog,
    private mockDataService: MockDataService
  ) {}

  ngOnInit(): void {
    this.initializeData();
  }

  private initializeData(): void {
    const mockParcelData = this.mockDataService.getParcelData();
    this.nextId = Math.max(...mockParcelData.map(p => parseInt(p.id.replace('#PRL-', '')))) + 1;

    this.parcelCrud.initializeData(mockParcelData);
    this.parcelPagination$.initialize(mockParcelData, 10);

    this.parcelCrud.getData$().subscribe(data => {
      this.parcelPagination$.updateData(data);
    });

    this.parcelPagination$.getPaginatedData$().subscribe(result => {
      this.parcelData = result.data;
      this.parcelPagination = result.pagination;
    });
  }

  openModal() {
    this.dialog.open(AddParcelDialogComponent, this.DIALOG_CONFIG)
      .afterClosed().subscribe((r: any) => {
        if (r) {
          const newParcel: ParcelData = {
            id: '#PRL-' + this.nextId++,
            name: r.name || 'New Parcel',
            station: r.station || '',
            revenue: r.revenue ? '₹' + r.revenue.toLocaleString('en-IN') : '₹0',
            weight: r.weight ? r.weight + ' Tonnes' : '0 Tonnes',
            pkgCount: r.package ? r.package + ' Units' : '0 Units',
            date: r.date || new Date().toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' }),
            items: r.items || 'Non-Perish'
          };
          this.parcelCrud.add(newParcel);
        }
      });
  }

  editParcel(item: ParcelData, pageIndex: number) {
    const actualIndex = this.getActualIndex(pageIndex);
    this.dialog.open(AddParcelDialogComponent, { ...this.DIALOG_CONFIG, data: { ...item } })
      .afterClosed().subscribe((r: any) => {
        if (r) {
          this.parcelCrud.updateByIndex(actualIndex, { ...item, ...r });
        }
      });
  }

  deleteParcel(pageIndex: number) {
    const actualIndex = this.getActualIndex(pageIndex);
    this.parcelCrud.deleteByIndex(actualIndex);
  }

  onPageChange(page: number) {
    this.parcelPagination$.goToPage(page);
  }

  onPageSizeChange(size: number) {
    this.parcelPagination$.setPageSize(size);
  }

  private getActualIndex(pageIndex: number): number {
    if (!this.parcelPagination) return pageIndex;
    return (this.parcelPagination.currentPage - 1) * this.parcelPagination.pageSize + pageIndex;
  }
}
