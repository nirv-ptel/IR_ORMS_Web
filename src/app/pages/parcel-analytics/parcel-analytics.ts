import { CommonModule } from '@angular/common';
import { Component, AfterViewInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatOptionModule, provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

import { DateRangeService, DateRange } from '../../services/date-range.service';

declare var Highcharts: any;

@Component({
  selector: 'app-parcel-analytics',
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
  templateUrl: './parcel-analytics.html',
  styleUrls: ['./parcel-analytics.scss']
})
export class ParcelAnalyticsComponent implements AfterViewInit, OnDestroy {

  @ViewChild('revenueArea')  revenueEl!:  ElementRef;
  @ViewChild('weightLine')   weightEl!:   ElementRef;
  @ViewChild('locationPie')  locationEl!: ElementRef;
  @ViewChild('itemsBar')     itemsEl!:    ElementRef;

  private charts: any[] = [];

  items         = '';
  stationFilter = '';
  startDate: Date | null = null;
  endDate: Date | null = null;
  selectedDateRange: DateRange | null = null;

  constructor(private dateRangeService: DateRangeService) {}

  onMaterialDateChange(): void {
    if (this.startDate && this.endDate) {
      this.selectedDateRange = { label: 'Custom', startDate: this.startDate, endDate: this.endDate };
      setTimeout(() => this.renderCharts(), 100);
    } else if (!this.startDate && !this.endDate) {
      this.selectedDateRange = null;
      setTimeout(() => this.renderCharts(), 100);
    }
  }

  summary = [
    { label: 'TOTAL REVENUE (CR.)', value: '394.44', delta: '+6.2%',  up: true,  sub: 'YoY growth' },
    { label: 'TOTAL WEIGHT (MT)',   value: '152.85', delta: '+3.8%',  up: true,  sub: 'vs last year' },
    { label: 'ACTIVE STATIONS',     value: '28',     delta: '+2',     up: true,  sub: 'New this quarter' }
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

  private readonly biMonths = ['APR', 'JUN', 'AUG', 'OCT', 'DEC', 'FEB'];

  ngAfterViewInit(): void {
    setTimeout(() => this.renderCharts(), 100);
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

    // 1. Month-wise Revenue – Areaspline
    this.charts.push(Highcharts.chart(this.revenueEl.nativeElement, {
      ...t,
      chart: { ...t.chart, type: 'areaspline', height: 280 },
      title: { text: 'Month-wise Revenue', ...t.title },
      subtitle: { text: 'Revenue in ₹ Cr. — FY 2024-25', ...t.subtitle },
      xAxis: { ...t.xAxis, categories: this.biMonths },
      yAxis: { ...t.yAxis, title: { text: '₹ Crore', style: { color: '#64748b' } } },
      plotOptions: {
        areaspline: {
          fillColor: { linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
            stops: [[0, 'rgba(37,99,235,0.35)'], [1, 'rgba(37,99,235,0.02)']] },
          marker: { radius: 4 }, lineWidth: 2
        }
      },
      series: [{
        name: 'Revenue (Cr.)',
        data: [2800, 3800, 3000, 5200, 2600, 5800].map(v => Math.round(v * m)),
        color: '#2563EB'
      }],
      tooltip: { ...t.tooltip, valueSuffix: ' Cr.' }
    }));

    // 2. Month-wise Weight – Spline (Current vs Prev Year)
    this.charts.push(Highcharts.chart(this.weightEl.nativeElement, {
      ...t,
      chart: { ...t.chart, type: 'spline', height: 280 },
      title: { text: 'Month-wise Weight', ...t.title },
      subtitle: { text: 'Weight in MT — Current vs Previous Year', ...t.subtitle },
      xAxis: { ...t.xAxis, categories: this.biMonths },
      yAxis: { ...t.yAxis, title: { text: 'Weight (MT)', style: { color: '#64748b' } } },
      series: [
        { name: 'FY 2024-25', data: [2500, 3800, 4500, 5200, 3000, 3000].map(v => Math.round(v * m)), color: '#10B981', marker: { radius: 4 } },
        { name: 'FY 2023-24', data: [5200, 5500, 4500, 3500, 3200, 2500].map(v => Math.round(v * m)), color: '#64748B', dashStyle: 'ShortDash', marker: { radius: 4 } }
      ],
      tooltip: { ...t.tooltip, valueSuffix: ' MT' }
    }));

    // 3. Location-wise Revenue – Donut
    this.charts.push(Highcharts.chart(this.locationEl.nativeElement, {
      ...t,
      chart: { ...t.chart, type: 'pie', height: 280 },
      title: { text: 'Location-wise Revenue', ...t.title },
      subtitle: { text: 'Revenue distribution by station', ...t.subtitle },
      plotOptions: { pie: { innerSize: '60%', dataLabels: { enabled: false }, showInLegend: true, borderWidth: 0 } },
      series: [{
        name: 'Revenue %',
        data: [
          { name: 'ADI',   y: 61.8, color: '#2563EB' },
          { name: 'PNU',   y: 16.1, color: '#10B981' },
          { name: 'LCH',   y: 13.0, color: '#F59E0B' },
          { name: 'ASV',   y: 5.0,  color: '#8B5CF6' },
          { name: 'SBIB',  y: 2.5,  color: '#EC4899' },
          { name: 'Other', y: 1.6,  color: '#64748B' }
        ]
      }],
      tooltip: { ...t.tooltip, pointFormat: '<b>{point.name}</b>: {point.y:.1f}%' }
    }));

    // 4. Items Revenue vs Weight – Grouped Column
    this.charts.push(Highcharts.chart(this.itemsEl.nativeElement, {
      ...t,
      chart: { ...t.chart, type: 'column', height: 280 },
      title: { text: 'Items: Revenue vs Weight', ...t.title },
      subtitle: { text: 'Revenue in ₹ Cr. and Weight in MT', ...t.subtitle },
      xAxis: { ...t.xAxis, categories: ['Leasing', 'Non-Perish', 'RMT', 'Perish', 'Luggage'] },
      yAxis: { ...t.yAxis, title: { text: 'Value', style: { color: '#64748b' } } },
      plotOptions: { column: { grouping: true, borderWidth: 0, borderRadius: 3 } },
      series: [
        { name: 'Revenue (Cr.)', data: [145.43, 102.52, 133.33, 12.06, 1.10].map(v => Number((v * m).toFixed(2))), color: '#2563EB' },
        { name: 'Weight (MT)',   data: [134.43,   4.42,   2.71, 10.29, 1.00].map(v => Number((v * m).toFixed(2))), color: '#F59E0B' }
      ],
      tooltip: { ...t.tooltip }
    }));
  }

  ngOnDestroy(): void {
    this.charts.forEach(c => { try { c.destroy(); } catch(_) {} });
  }
}
