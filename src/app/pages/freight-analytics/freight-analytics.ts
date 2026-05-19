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
  selector: 'app-freight-analytics',
  standalone: true,
  providers: [provideNativeDateAdapter()],
  imports: [CommonModule, FormsModule, MatFormFieldModule, MatSelectModule, MatInputModule, MatOptionModule, MatDatepickerModule, MatNativeDateModule],
  templateUrl: './freight-analytics.html',
  styleUrls: ['./freight-analytics.scss']
})
export class FreightAnalyticsComponent implements AfterViewInit, OnDestroy {

  @ViewChild('freightLine')    freightEl!:   ElementRef;
  @ViewChild('wagonsLine')     wagonsEl!:    ElementRef;
  @ViewChild('locationDonut')  locationEl!:  ElementRef;
  @ViewChild('commodityDonut') commodityEl!: ElementRef;

  private charts: any[] = [];

  customer  = '';
  location  = '';
  commodity = '';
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

  metrics = [
    { label: 'REVENUE IN CR.',   value: '467.47', delta: '-6.5%', up: false },
    { label: 'WEIGHT 1000 TONS', value: '312.80', delta: '-3.2%', up: false },
    { label: 'WAGONS',           value: '298.15', delta: '+1.8%', up: true  },
    { label: 'AVERAGE LEAD',     value: '14.65',  delta: '-0.9%', up: false }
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

  private readonly months = ['APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC','JAN','FEB','MAR'];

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

    // 1. Multi-Year Freight Revenue – Spline
    this.charts.push(Highcharts.chart(this.freightEl.nativeElement, {
      ...t,
      chart: { ...t.chart, type: 'spline', height: 300 },
      title: { text: 'Month-wise Freight Revenue', ...t.title },
      subtitle: { text: 'Revenue in ₹ Cr. across 3 financial years', ...t.subtitle },
      xAxis: { ...t.xAxis, categories: this.months },
      yAxis: { ...t.yAxis, title: { text: '₹ Crore', style: { color: '#64748b' } } },
      series: [
        { name: 'FY 2024-25', data: [320,410,380,460,520,500,640,720,680,760,820,880].map(v => Math.round(v * m)), color: '#2563EB', marker: { radius: 3 } },
        { name: 'FY 2023-24', data: [280,350,340,420,480,470,580,660,620,700,760,820].map(v => Math.round(v * m)), color: '#10B981', marker: { radius: 3 }, dashStyle: 'ShortDash' },
        { name: 'FY 2022-23', data: [220,290,310,380,430,420,520,600,560,640,700,760].map(v => Math.round(v * m)), color: '#64748B', marker: { radius: 3 }, dashStyle: 'Dot' }
      ],
      tooltip: { ...t.tooltip, valueSuffix: ' Cr.' }
    }));

    // 2. Month-wise Wagons Loading – Spline
    this.charts.push(Highcharts.chart(this.wagonsEl.nativeElement, {
      ...t,
      chart: { ...t.chart, type: 'spline', height: 300 },
      title: { text: 'Month-wise Wagons Loading', ...t.title },
      subtitle: { text: 'Number of wagons across 3 financial years', ...t.subtitle },
      xAxis: { ...t.xAxis, categories: this.months },
      yAxis: { ...t.yAxis, title: { text: 'Wagons', style: { color: '#64748b' } } },
      series: [
        { name: 'FY 2024-25', data: [180,210,240,260,290,310,340,320,300,280,260,250].map(v => Math.round(v * m)), color: '#F59E0B', marker: { radius: 3 } },
        { name: 'FY 2023-24', data: [150,180,210,230,260,280,300,290,270,250,230,220].map(v => Math.round(v * m)), color: '#8B5CF6', marker: { radius: 3 }, dashStyle: 'ShortDash' },
        { name: 'FY 2022-23', data: [120,150,180,200,230,250,270,260,240,220,200,190].map(v => Math.round(v * m)), color: '#64748B', marker: { radius: 3 }, dashStyle: 'Dot' }
      ],
      tooltip: { ...t.tooltip, valueSuffix: ' wagons' }
    }));

    // 3. Location-wise Revenue – Donut
    this.charts.push(Highcharts.chart(this.locationEl.nativeElement, {
      ...t,
      chart: { ...t.chart, type: 'pie', height: 280 },
      title: { text: 'Location-wise Revenue', ...t.title },
      subtitle: { text: '₹467.47 Cr. total freight revenue', ...t.subtitle },
      plotOptions: { pie: { innerSize: '60%', dataLabels: { enabled: false }, showInLegend: true, borderWidth: 0 } },
      series: [{
        name: 'Revenue %',
        data: [
          { name: 'ADI',   y: 45, color: '#2563EB' },
          { name: 'PNU',   y: 25, color: '#10B981' },
          { name: 'LCH',   y: 15, color: '#F59E0B' },
          { name: 'BRC',   y: 10, color: '#8B5CF6' },
          { name: 'OTHER', y: 5,  color: '#64748B' }
        ]
      }],
      tooltip: { ...t.tooltip, pointFormat: '<b>{point.name}</b>: {point.y}%' }
    }));

    // 4. Commodity-wise Revenue – Donut
    this.charts.push(Highcharts.chart(this.commodityEl.nativeElement, {
      ...t,
      chart: { ...t.chart, type: 'pie', height: 280 },
      title: { text: 'Commodity-wise Revenue', ...t.title },
      subtitle: { text: 'Revenue share by commodity type', ...t.subtitle },
      plotOptions: { pie: { innerSize: '60%', dataLabels: { enabled: false }, showInLegend: true, borderWidth: 0 } },
      series: [{
        name: 'Revenue %',
        data: [
          { name: 'Coal',   y: 38, color: '#2563EB' },
          { name: 'Cement', y: 22, color: '#10B981' },
          { name: 'Iron',   y: 18, color: '#F59E0B' },
          { name: 'Grain',  y: 12, color: '#8B5CF6' },
          { name: 'Fert.',  y: 7,  color: '#EC4899' },
          { name: 'Other',  y: 3,  color: '#64748B' }
        ]
      }],
      tooltip: { ...t.tooltip, pointFormat: '<b>{point.name}</b>: {point.y}%' }
    }));
  }

  ngOnDestroy(): void {
    this.charts.forEach(c => { try { c.destroy(); } catch(_) {} });
  }
}
