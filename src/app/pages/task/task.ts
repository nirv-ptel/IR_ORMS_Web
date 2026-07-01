import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { AddTaskDialogComponent } from './add-task-dialog/add-task-dialog';

import { MockDataService } from '../../services/mock-data.service';
import { CrudService } from '../../services/crud.service';
import { PaginationService, PaginationState } from '../../services/pagination.service';
import { PaginationComponent } from '../../components/pagination/pagination.component';
import { TaskItem } from '../../models/task.model';

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [CommonModule, FormsModule, MatDialogModule, PaginationComponent],
  templateUrl: './task.html',
  styles: [`      
    .task-grid { grid-template-columns: 10% 10% 150px 10% 10% 10% 175px 10% 175px; }
    @media screen and (max-width: 1280px) {
      .task-grid { grid-template-columns: 250px 200px 200px 200px 200px 200px 200px 300px 200px; }
    }
  `],
})
export class TaskComponent implements OnInit {

  taskData: TaskItem[] = [];
  taskPagination: PaginationState | null = null;
  private nextTaskNum = 1;

  private readonly DIALOG_CONFIG = { width: '600px', panelClass: 'task-dialog-container', backdropClass: 'custom-backdrop' };

  private taskCrud = new CrudService<TaskItem>();
  private taskPagination$ = new PaginationService<TaskItem>();

  constructor(
    private dialog: MatDialog,
    private mockDataService: MockDataService
  ) {}

  ngOnInit(): void {
    this.initializeData();
  }

  private initializeData(): void {
    const mockTasks = this.mockDataService.getTaskData();
    this.nextTaskNum = mockTasks.length + 1;

    this.taskCrud.initializeData(mockTasks);
    this.taskPagination$.initialize(mockTasks, 10);

    this.taskCrud.getData$().subscribe(data => {
      this.taskPagination$.updateData(data);
    });

    this.taskPagination$.getPaginatedData$().subscribe(result => {
      this.taskData = result.data;
      this.taskPagination = result.pagination;
    });
  }

  openAddTaskDialog() {
    this.dialog.open(AddTaskDialogComponent, this.DIALOG_CONFIG)
      .afterClosed().subscribe(r => {
        if (r) {
          this.taskCrud.add({
            ...r,
            taskId: 'TSK-' + String(this.nextTaskNum++).padStart(3, '0'),
            status: 'Pending'
          });
        }
      });
  }

  editTask(item: TaskItem, pageIndex: number) {
    const actualIndex = this.getActualIndex(pageIndex);
    this.dialog.open(AddTaskDialogComponent, { ...this.DIALOG_CONFIG, data: { ...item } })
      .afterClosed().subscribe(r => { if (r) this.taskCrud.updateByIndex(actualIndex, { ...item, ...r }); });
  }

  deleteTask(pageIndex: number) {
    const actualIndex = this.getActualIndex(pageIndex);
    this.taskCrud.deleteByIndex(actualIndex);
  }

  onPageChange(page: number) {
    this.taskPagination$.goToPage(page);
  }

  onPageSizeChange(size: number) {
    this.taskPagination$.setPageSize(size);
  }

  private getActualIndex(pageIndex: number): number {
    if (!this.taskPagination) return pageIndex;
    return (this.taskPagination.currentPage - 1) * this.taskPagination.pageSize + pageIndex;
  }

  statusClass(status: string) {
    return status === 'Completed'
      ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
      : 'bg-amber-500/20 text-amber-400 border-amber-500/30';
  }
}
