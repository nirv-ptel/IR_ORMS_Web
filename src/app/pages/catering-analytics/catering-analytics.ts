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
  selector: 'app-catering-analytics',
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
  templateUrl: './catering-analytics.html',
  styleUrls: ['./catering-analytics.scss']
})
export class CateringAnalyticsComponent implements AfterViewInit, OnDestroy {

  @ViewChild('unitDonut')     unitDonutEl!:     ElementRef;
  @ViewChild('categoryDonut') categoryDonutEl!: ElementRef;
  @ViewChild('monthlyBar')    monthlyBarEl!:    ElementRef;
  @ViewChild('occupancyLine') occupancyLineEl!: ElementRef;

  private charts: any[] = [];

  category  = '';
  station   = '';
  unitType  = '';
  startDate: Date | null = null;
  endDate: Date | null = null;
  selectedDateRange: DateRange | null = null;

  summary = [
    { label: 'TOTAL REVENUE (CR.)', value: '142.80', delta: '+4.2%', up: true,  sub: 'YoY growth' },
    { label: 'ACTIVE UNITS',        value: '384',    delta: '+12',   up: true,  sub: 'New this quarter' },
    { label: 'STALL OCCUPANCY',     value: '86.5%',  delta: '-1.1%', up: false, sub: 'Target: 90%' }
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
    return 1.1;
  }

  private renderCharts(): void {
    const t = this.HC_THEME;
    const m = this.getMockMultiplier();

    // 1. Unit-wise Revenue – Donut
    this.charts.push(Highcharts.chart(this.unitDonutEl.nativeElement, {
      ...t,
      chart: { ...t.chart, type: 'pie', height: 280 },
      title: { text: 'Unit-wise Revenue', ...t.title },
      subtitle: { text: '384 Active Units', ...t.subtitle },
      plotOptions: {
        pie: {
          innerSize: '60%', dataLabels: { enabled: false },
          showInLegend: true, borderWidth: 0,
          point: { events: {} }
        }
      },
      series: [{
        name: 'Revenue %',
        data: [
          { name: 'Food Plaza',   y: 32, color: '#2563EB' },
          { name: 'Jan Ahaar',    y: 24, color: '#10B981' },
          { name: 'Refresh Room', y: 18, color: '#F59E0B' },
          { name: 'Book Stall',   y: 12, color: '#8B5CF6' },
          { name: 'Milk Stall',   y: 8,  color: '#EC4899' },
          { name: 'Other',        y: 6,  color: '#64748B' }
        ]
      }],
      tooltip: { ...t.tooltip, pointFormat: '<b>{point.name}</b>: {point.y}%' }
    }));

    // 2. Category-wise Revenue – Donut
    this.charts.push(Highcharts.chart(this.categoryDonutEl.nativeElement, {
      ...t,
      chart: { ...t.chart, type: 'pie', height: 280 },
      title: { text: 'Category-wise Revenue', ...t.title },
      subtitle: { text: '₹142.80 Cr. Total', ...t.subtitle },
      plotOptions: {
        pie: {
          innerSize: '60%', dataLabels: { enabled: false },
          showInLegend: true, borderWidth: 0
        }
      },
      series: [{
        name: 'Revenue %',
        data: [
          { name: 'Veg Meals',   y: 36, color: '#2563EB' },
          { name: 'Non-Veg',     y: 22, color: '#10B981' },
          { name: 'Beverages',   y: 18, color: '#F59E0B' },
          { name: 'Snacks',      y: 14, color: '#8B5CF6' },
          { name: 'Merchandise', y: 10, color: '#EC4899' }
        ]
      }],
      tooltip: { ...t.tooltip, pointFormat: '<b>{point.name}</b>: {point.y}%' }
    }));

    // 3. Monthly Revenue – Column
    this.charts.push(Highcharts.chart(this.monthlyBarEl.nativeElement, {
      ...t,
      chart: { ...t.chart, type: 'column', height: 280 },
      title: { text: 'Monthly Revenue Trend', ...t.title },
      subtitle: { text: 'Revenue in ₹ Cr. — FY 2024-25', ...t.subtitle },
      xAxis: { ...t.xAxis, categories: ['APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC','JAN','FEB','MAR'] },
      yAxis: { ...t.yAxis, title: { text: '₹ Crore', style: { color: '#64748b' } } },
      plotOptions: {
        column: {
          borderRadius: 4, borderWidth: 0,
          dataLabels: { enabled: false },
          colorByPoint: false
        }
      },
      series: [{
        name: 'Revenue (Cr.)',
        data: [9.8, 10.4, 11.2, 12.6, 12.1, 11.9, 13.2, 14.1, 13.7, 12.4, 11.8, 12.9].map(v => Number((v * m).toFixed(1))),
        color: {
          linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
          stops: [[0, '#2563EB'], [1, '#1e3a8a']]
        }
      }],
      tooltip: { ...t.tooltip, valueSuffix: ' Cr.' }
    }));

    // 4. Stall Occupancy Trend – Spline
    this.charts.push(Highcharts.chart(this.occupancyLineEl.nativeElement, {
      ...t,
      chart: { ...t.chart, type: 'spline', height: 260 },
      title: { text: 'Stall Occupancy Trend', ...t.title },
      subtitle: { text: 'Monthly occupancy % — Target: 90%', ...t.subtitle },
      xAxis: { ...t.xAxis, categories: ['APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC','JAN','FEB','MAR'] },
      yAxis: {
        ...t.yAxis,
        title: { text: 'Occupancy %', style: { color: '#64748b' } },
        max: 100,
        plotLines: [{ color: '#f59e0b', width: 1.5, value: 90, dashStyle: 'Dash',
          label: { text: 'Target 90%', style: { color: '#f59e0b', fontSize: '10px' } } }]
      },
      series: [
        {
          name: 'Occupancy %',
          data: [84, 85, 87, 89, 88, 86, 90, 91, 88, 85, 84, 87].map(v => Math.min(100, Math.round(v * m))),
          color: '#10B981', marker: { fillColor: '#10B981', radius: 4 }
        }
      ],
      tooltip: { ...t.tooltip, valueSuffix: '%' }
    }));
  }

  ngOnDestroy(): void {
    this.charts.forEach(c => { try { c.destroy(); } catch(_) {} });
  }
}
