import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { DateRangeService, DateRange, PredefinedRange } from '../../services/date-range.service';

@Component({
  selector: 'app-date-range-picker',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  template: `
    <div class="date-range-container glass-card rounded-xl">
      <div class="date-range-wrapper">
        <!-- Predefined Ranges -->
        <div class="predefined-ranges">
          <button
            *ngFor="let range of predefinedRanges"
            class="range-btn"
            [class.active]="isActiveRange(range.value)"
            (click)="selectPredefinedRange(range.value)"
            matTooltip="{{ range.label }}"
            mat-button>
            {{ range.label }}
          </button>
        </div>

        <!-- Custom Date Range -->
        <div class="custom-date-range">
          <mat-form-field class="date-field">
            <mat-label>From</mat-label>
            <input
              matInput
              type="date"
              [value]="startDateString"
              (change)="onStartDateChange($event)"
              (input)="onStartDateChange($event)">
          </mat-form-field>

          <span class="separator">→</span>

          <mat-form-field class="date-field">
            <mat-label>To</mat-label>
            <input
              matInput
              type="date"
              [value]="endDateString"
              (change)="onEndDateChange($event)"
              (input)="onEndDateChange($event)">
          </mat-form-field>

          <button
            mat-icon-button
            (click)="applyCustomRange()"
            matTooltip="Apply custom range"
            class="apply-btn">
            <mat-icon>check_circle</mat-icon>
          </button>
        </div>

        <!-- Display Info -->
        <div class="range-info">
          <span class="info-label">Selected Range:</span>
          <span class="info-value">{{ currentRangeLabel }}</span>
          <span class="info-days">{{ dayCount }} days</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .date-range-container {
      width: 100%;
      padding: 16px;
      margin-bottom: 24px;
    }

    .date-range-wrapper {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .predefined-ranges {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
    }

    .range-btn {
      padding: 8px 16px !important;
      font-size: 13px !important;
      height: 36px !important;
      border: 1px solid rgba(255, 255, 255, 0.1);
      background-color: rgba(255, 255, 255, 0.05);
      color: #94a3b8;
      border-radius: 8px;
      transition: all 0.2s ease;
      cursor: pointer;
    }

    .range-btn:hover {
      background-color: rgba(255, 255, 255, 0.1);
      border-color: rgba(255, 255, 255, 0.2);
      color: #fff;
    }

    .range-btn.active {
      background-color: rgba(59, 130, 246, 0.2);
      color: #60a5fa;
      border-color: rgba(59, 130, 246, 0.5);
      font-weight: 600;
    }

    .custom-date-range {
      display: flex;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
    }

    .date-field {
      flex: 1;
      min-width: 160px;
      max-width: 220px;
    }

    ::ng-deep .date-field .mat-mdc-form-field-infix {
      padding-top: 10px !important;
      padding-bottom: 10px !important;
    }

    ::ng-deep .date-field input[type="date"]::-webkit-calendar-picker-indicator {
      filter: invert(1);
      opacity: 0.6;
      cursor: pointer;
    }
    ::ng-deep .date-field input[type="date"]::-webkit-calendar-picker-indicator:hover {
      opacity: 1;
    }

    .separator {
      color: #64748b;
      font-weight: bold;
      margin: 0 4px;
    }

    .apply-btn {
      color: #3b82f6 !important;
      width: 40px !important;
      height: 40px !important;
    }

    .apply-btn:hover {
      background-color: rgba(59, 130, 246, 0.1) !important;
    }

    .range-info {
      display: flex;
      align-items: center;
      gap: 10px;
      padding-top: 12px;
      font-size: 13px;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
    }

    .info-label {
      font-weight: 600;
      color: #94a3b8;
    }

    .info-value {
      color: #60a5fa;
      font-weight: 600;
    }

    .info-days {
      color: #64748b;
      margin-left: auto;
      font-style: italic;
    }

    /* Responsive Design */
    @media (max-width: 768px) {
      .date-range-container {
        padding: 12px;
      }
      .predefined-ranges { gap: 8px; }
      .range-btn {
        padding: 6px 12px !important;
        font-size: 12px !important;
        height: 32px !important;
      }
      .custom-date-range { flex-direction: column; align-items: stretch; }
      .date-field { max-width: 100%; }
      .separator { display: none; }
      .range-info { flex-wrap: wrap; gap: 8px; }
      .info-days { margin-left: 0; width: 100%; }
    }
  `]
})
export class DateRangePickerComponent implements OnInit {
  @Output() dateRangeChange = new EventEmitter<DateRange>();

  predefinedRanges: PredefinedRange[] = [];
  currentRangeLabel: string = '';
  dayCount: number = 0;
  startDateString: string = '';
  endDateString: string = '';
  activeRangeValue: string = '';

  constructor(private dateRangeService: DateRangeService) {}

  ngOnInit(): void {
    this.predefinedRanges = this.dateRangeService.getPredefinedRanges();
    this.updateCurrentRange();
    this.subscribeToDateRange();
  }

  private subscribeToDateRange(): void {
    this.dateRangeService.getDateRange$().subscribe(range => {
      this.updateCurrentRange();
    });
  }

  private updateCurrentRange(): void {
    const range = this.dateRangeService.getDateRange();
    this.currentRangeLabel = range.label;
    this.startDateString = this.dateRangeService.formatDateForInput(range.startDate);
    this.endDateString = this.dateRangeService.formatDateForInput(range.endDate);
    this.dayCount = this.dateRangeService.getDayCount(range.startDate, range.endDate);
  }

  selectPredefinedRange(value: string): void {
    this.activeRangeValue = value;
    this.dateRangeService.setPredefinedRange(value);
    this.updateCurrentRange();
    this.emitDateRange();
  }

  onStartDateChange(event: any): void {
    this.startDateString = event.target.value;
  }

  onEndDateChange(event: any): void {
    this.endDateString = event.target.value;
  }

  applyCustomRange(): void {
    if (this.startDateString && this.endDateString) {
      const startDate = this.dateRangeService.parseDate(this.startDateString);
      const endDate = this.dateRangeService.parseDate(this.endDateString);
      this.dateRangeService.setDateRange(startDate, endDate);
      this.activeRangeValue = '';
      this.updateCurrentRange();
      this.emitDateRange();
    }
  }

  isActiveRange(value: string): boolean {
    return this.activeRangeValue === value;
  }

  private emitDateRange(): void {
    const range = this.dateRangeService.getDateRange();
    this.dateRangeChange.emit(range);
  }
}
