import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { AddTaskDialogComponent } from './add-task-dialog/add-task-dialog';

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [CommonModule, FormsModule, MatDialogModule],
  templateUrl: './task.html',
  styles: [`      
    .task-grid { grid-template-columns: 10% 10% 150px 10% 10% 10% 175px 10% 175px; }
    @media screen and (max-width: 1280px) {
      .task-grid { grid-template-columns: 250px 200px 200px 200px 200px 200px 200px 300px 200px; }
    }
  `],
})
export class TaskComponent {

  taskData = [
    { taskId: 'TSK-001', category: 'Infrastructure', description: 'Platform renovation at ADI station', responsibleOfficer: 'DRM ADI', executingOfficer: 'SSE Works',   targetDate: '2024-06-30', remark: 'In progress', status: 'Pending'    },
    { taskId: 'TSK-002', category: 'Safety',          description: 'Fire safety audit – BRC division',   responsibleOfficer: 'ADSTE',   executingOfficer: 'ASTE BRC',    targetDate: '2024-05-15', remark: 'Audit scheduled', status: 'Pending' },
    { taskId: 'TSK-003', category: 'Operations',      description: 'Train timing optimization Q2',        responsibleOfficer: 'DRM ST',  executingOfficer: 'SR.DCM',      targetDate: '2024-07-01', remark: 'Data collection', status: 'Completed' },
    { taskId: 'TSK-004', category: 'HR',              description: 'Recruitment drive for Group D',       responsibleOfficer: 'DRM PNU', executingOfficer: 'SPO PNU',     targetDate: '2024-08-10', remark: '',               status: 'Pending'    },
    { taskId: 'TSK-005', category: 'Finance',         description: 'Annual budget reconciliation FY25',   responsibleOfficer: 'FA&CAO',  executingOfficer: 'Sr. AAO',     targetDate: '2024-05-31', remark: 'Under review',   status: 'Completed' },
    { taskId: 'TSK-006', category: 'IT',              description: 'IRMS software deployment',            responsibleOfficer: 'CMT',     executingOfficer: 'IT Cell ADI', targetDate: '2024-09-30', remark: 'Testing phase',  status: 'Pending'    },
  ];
  private nextTaskNum = 7;

  private readonly DIALOG_CONFIG = { width: '600px', panelClass: 'task-dialog-container', backdropClass: 'custom-backdrop' };

  constructor(private dialog: MatDialog) {}

  openAddTaskDialog() {
    this.dialog.open(AddTaskDialogComponent, this.DIALOG_CONFIG)
      .afterClosed().subscribe(r => {
        if (r) {
          this.taskData.push({
            ...r,
            taskId: 'TSK-' + String(this.nextTaskNum++).padStart(3, '0'),
            status: 'Pending'
          });
        }
      });
  }

  editTask(item: any, i: number) {
    this.dialog.open(AddTaskDialogComponent, { ...this.DIALOG_CONFIG, data: { ...item } })
      .afterClosed().subscribe(r => { if (r) this.taskData[i] = { ...this.taskData[i], ...r }; });
  }

  deleteTask(i: number) { this.taskData.splice(i, 1); }

  statusClass(status: string) {
    return status === 'Completed'
      ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
      : 'bg-amber-500/20 text-amber-400 border-amber-500/30';
  }
}
