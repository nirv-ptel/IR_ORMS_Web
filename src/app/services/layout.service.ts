import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LayoutService {
  private isSidebarCollapsed = new BehaviorSubject<boolean>(false);
  isSidebarCollapsed$ = this.isSidebarCollapsed.asObservable();

  toggleSidebar(): void {
    this.isSidebarCollapsed.next(!this.isSidebarCollapsed.value);
  }

  setSidebarCollapsed(collapsed: boolean): void {
    this.isSidebarCollapsed.next(collapsed);
  }

  get isCollapsed(): boolean {
    return this.isSidebarCollapsed.value;
  }
}
