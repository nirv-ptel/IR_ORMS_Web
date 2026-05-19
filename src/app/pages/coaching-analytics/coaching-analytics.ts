import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Component, AfterViewInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatOptionModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule, provideNativeDateAdapter } from '@angular/material/core';
import { DateRangeService, DateRange } from '../../services/date-range.service';

declare var Highcharts: any;

@Component({
  selector: 'app-coaching-analytics',
  standalone: true,
  providers: [provideNativeDateAdapter()],
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatOptionModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './coaching-analytics.html',
  styleUrls: ['./coaching-analytics.scss']
})
export class CoachingAnalyticsComponent implements AfterViewInit, OnDestroy {

  @ViewChild('passengerChart') passengerEl!: ElementRef;
  @ViewChild('revenueChart')   revenueEl!:   ElementRef;
  @ViewChild('growthChart')    growthEl!:    ElementRef;
  @ViewChild('classDonut')     classEl!:     ElementRef;

  private charts: any[] = [];

  station   = '';
  month     = '';
  startDate: Date | null = null;
  endDate: Date | null = null;
  selectedDateRange: DateRange | null = null;

  summary = [
    { label: 'TOTAL PASSENGERS (LAKH)', value: '245',    delta: '+8.4%',  up: true,  sub: 'vs last year' },
    { label: 'TOTAL REVENUE (CR.)',     value: '315',    delta: '+11.2%', up: true,  sub: 'YoY growth' },
    { label: 'PUNCTUALITY',            value: '92.3%',  delta: '+1.5%',  up: true,  sub: 'On-time performance' }
  ];

  private readonly HC_THEME = {
    chart:  { backgroundColor: 'transparent', style: { fontFamily: 'Inter, sans-serif' } },
    title:  { style: { color: '#fff', fontSize: '13px', fontWeight: '700' } },
    subtitle: { style: { color: '#64748b', fontSize: '11px' } },
    legend: { itemStyle: { color: '#94a3b8', fontSize: '11px', fontWeight: '500' }, itemHoverStyle: { color: '#fff' } },
    tooltip: { backgroundColor: '#1e293b', borderColor: '#334155', style: { color: '#e2e8f0' }, borderRadius: 10 },
    xAxis:  { labels: { style: { color: '#64748b', fontSize: '10px' } }, lineColor: '#1e293b', tickColor: '#1e293b', gridLineColor: '#1e293b' },
    yAxis:  { labels: { style: { color: '#64748b', fontSize: '10px' } }, gridLineColor: '#1e293b', title: { style: { color: '#64748b' } } },
    credits: { enabled: false }
  };

  constructor(private dateRangeService: DateRangeService) {}

  ngAfterViewInit(): void {
    setTimeout(() => this.renderCharts(), 100);
  }

  onMaterialDateChange(): void {
    if (this.startDate && this.endDate) {
      this.selectedDateRange = { label: 'Custom', startDate: this.startDate, endDate: this.endDate };
      setTimeout(() => this.renderCharts(), 100);
    } else if (!this.startDate && !this.endDate) {
      this.selectedDateRange = null;
      setTimeout(() => this.renderCharts(), 100);
    }
  }

  private getMockMultiplier(): number {
    if (!this.selectedDateRange) return 1;
    const days = this.dateRangeService.getDayCount(this.selectedDateRange.startDate, this.selectedDateRange.endDate);
    if (days <= 7) return 0.25;
    if (days <= 30) return 0.5;
    if (days <= 90) return 0.75;
    if (days <= 180) return 0.9;
    return 1.1; // Slightly random to show change for full year
  }

  private renderCharts(): void {
    const t = this.HC_THEME;
    const months5 = ['JAN', 'FEB', 'MAR', 'APR', 'MAY'];
    const m = this.getMockMultiplier();

    // 1. Reserved vs Unreserved Passengers – Grouped Column
    this.charts.push(Highcharts.chart(this.passengerEl.nativeElement, {
      ...t,
      chart: { ...t.chart, type: 'column', height: 280 },
      title: { text: 'Reserved vs Unreserved: Passengers', ...t.title },
      subtitle: { text: 'In Lakh — Jan to May 2025', ...t.subtitle },
      xAxis: { ...t.xAxis, categories: months5 },
      yAxis: { ...t.yAxis, title: { text: 'Passengers (Lakh)', style: { color: '#64748b' } } },
      plotOptions: { column: { grouping: true, borderWidth: 0, borderRadius: 3 } },
      series: [
        { name: 'Reserved',   data: [55, 35, 45, 65, 50].map(v => Math.round(v * m)), color: '#2563EB' },
        { name: 'Unreserved', data: [30, 20, 25, 35, 30].map(v => Math.round(v * m)), color: '#1E40AF' }
      ],
      tooltip: { ...t.tooltip, valueSuffix: ' L' }
    }));

    // 2. Reserved vs Unreserved Revenue – Grouped Column
    this.charts.push(Highcharts.chart(this.revenueEl.nativeElement, {
      ...t,
      chart: { ...t.chart, type: 'column', height: 280 },
      title: { text: 'Reserved vs Unreserved: Revenue', ...t.title },
      subtitle: { text: 'In ₹ Cr. — Jan to May 2025', ...t.subtitle },
      xAxis: { ...t.xAxis, categories: months5 },
      yAxis: { ...t.yAxis, title: { text: '₹ Crore', style: { color: '#64748b' } } },
      plotOptions: { column: { grouping: true, borderWidth: 0, borderRadius: 3 } },
      series: [
        { name: 'Reserved',   data: [50, 70, 60, 80, 55].map(v => Math.round(v * m)), color: '#10B981' },
        { name: 'Unreserved', data: [25, 40, 30, 45, 30].map(v => Math.round(v * m)), color: '#047857' }
      ],
      tooltip: { ...t.tooltip, valueSuffix: ' Cr.' }
    }));

    // 3. Passenger Growth Trend – Spline (Current vs Prev Year)
    this.charts.push(Highcharts.chart(this.growthEl.nativeElement, {
      ...t,
      chart: { ...t.chart, type: 'spline', height: 280 },
      title: { text: 'Passenger Growth Trend', ...t.title },
      subtitle: { text: 'Current Year vs Previous Year', ...t.subtitle },
      xAxis: { ...t.xAxis, categories: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'] },
      yAxis: { ...t.yAxis, title: { text: 'Passengers (Lakh)', style: { color: '#64748b' } } },
      series: [
        { name: 'FY 2024-25', data: [20, 35, 30, 50, 65, 85].map(v => Math.round(v * m)), color: '#2563EB', marker: { radius: 4 } },
        { name: 'FY 2023-24', data: [15, 18, 22, 28, 35, 45].map(v => Math.round(v * m)), color: '#64748B', dashStyle: 'ShortDash', marker: { radius: 4 } }
      ],
      tooltip: { ...t.tooltip, valueSuffix: ' L' }
    }));

    // 4. Class Distribution – Donut
    this.charts.push(Highcharts.chart(this.classEl.nativeElement, {
      ...t,
      chart: { ...t.chart, type: 'pie', height: 280 },
      title: { text: 'Class Distribution', ...t.title },
      subtitle: { text: 'Passengers by class type', ...t.subtitle },
      plotOptions: {
        pie: {
          innerSize: '60%', dataLabels: { enabled: false },
          showInLegend: true, borderWidth: 0
        }
      },
      series: [{
        name: 'Passengers %',
        data: [
          { name: 'AC Classes', y: 52, color: '#2563EB' },
          { name: 'Sleeper',    y: 28, color: '#1E40AF' },
          { name: 'General',    y: 15, color: '#64748B' },
          { name: 'Other',      y: 5,  color: '#94A3B8' }
        ]
      }],
      tooltip: { ...t.tooltip, pointFormat: '<b>{point.name}</b>: {point.y}%' }
    }));
  }

  ngOnDestroy(): void {
    this.charts.forEach(c => { try { c.destroy(); } catch(_) {} });
  }
}
