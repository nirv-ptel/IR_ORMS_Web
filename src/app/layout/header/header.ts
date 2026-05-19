import { CommonModule, NgClass, NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { LayoutService } from '../../services/layout.service';
import { ThemeService } from '../../services/theme.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, NgClass, NgFor, NgIf, MatMenuModule, MatButtonModule, MatSlideToggleModule, RouterLink],
  templateUrl: './header.html',
  styleUrls: ['./header.scss']
})
export class HeaderComponent {
  constructor(
    private layoutService: LayoutService,
    public themeService: ThemeService
  ) {}

  get isDark(): boolean {
    return this.themeService.isDark;
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  toggleSidebar() {
    this.layoutService.toggleSidebar();
  }

  notifications = [
    {
      id: 1,
      title: 'New Customer Registered',
      message: 'Rajesh Kumar has been added to Catering Master',
      time: '2 mins ago',
      type: 'success',
      icon: 'fa-user-plus'
    },
    {
      id: 2,
      title: 'Monthly Audit Pending',
      message: 'Division audit for March 2024 is due in 3 days',
      time: '1 hour ago',
      type: 'warning',
      icon: 'fa-exclamation-triangle'
    },
    {
      id: 3,
      title: 'System Update Scheduled',
      message: 'ORMS V4.2.2 will be deployed at 02:00 AM IST',
      time: '4 hours ago',
      type: 'info',
      icon: 'fa-sync'
    },
    {
      id: 4,
      title: 'Revenue Milestone Reached',
      message: 'Western Railway division crossed 1.2Cr this week',
      time: '6 hours ago',
      type: 'success',
      icon: 'fa-chart-line'
    },
    {
      id: 5,
      title: 'Server Latency Alert',
      message: 'Minor latency issues detected in Central division',
      time: 'Yesterday',
      type: 'danger',
      icon: 'fa-server'
    }
  ];

  get unreadCount() {
    return this.notifications.length;
  }
}
