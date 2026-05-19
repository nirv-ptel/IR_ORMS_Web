import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface CrudData {
  [key: string]: any;
}

@Injectable({
  providedIn: 'root'
})
export class CrudService<T extends CrudData> {
  private dataSubject = new BehaviorSubject<T[]>([]);
  public data$ = this.dataSubject.asObservable();

  constructor() {}

  /**
   * Initialize data with initial array
   */
  initializeData(initialData: T[]): void {
    this.dataSubject.next([...initialData]);
  }

  /**
   * Get all data
   */
  getAll(): T[] {
    return this.dataSubject.value;
  }

  /**
   * Get data by index
   */
  getByIndex(index: number): T | undefined {
    return this.dataSubject.value[index];
  }

  /**
   * Get data by a specific property
   */
  getByProperty(property: keyof T, value: any): T | undefined {
    return this.dataSubject.value.find(item => item[property] === value);
  }

  /**
   * Add new item
   */
  add(item: T): void {
    const current = this.dataSubject.value;
    this.dataSubject.next([...current, item]);
  }

  /**
   * Update item by index
   */
  updateByIndex(index: number, item: T): void {
    const current = this.dataSubject.value;
    if (index >= 0 && index < current.length) {
      current[index] = item;
      this.dataSubject.next([...current]);
    }
  }

  /**
   * Update item by property
   */
  updateByProperty(property: keyof T, value: any, item: Partial<T>): void {
    const current = this.dataSubject.value;
    const index = current.findIndex(i => i[property] === value);
    if (index >= 0) {
      current[index] = { ...current[index], ...item };
      this.dataSubject.next([...current]);
    }
  }

  /**
   * Delete item by index
   */
  deleteByIndex(index: number): void {
    const current = this.dataSubject.value;
    if (index >= 0 && index < current.length) {
      current.splice(index, 1);
      this.dataSubject.next([...current]);
    }
  }

  /**
   * Delete item by property
   */
  deleteByProperty(property: keyof T, value: any): void {
    const current = this.dataSubject.value;
    const index = current.findIndex(i => i[property] === value);
    if (index >= 0) {
      current.splice(index, 1);
      this.dataSubject.next([...current]);
    }
  }

  /**
   * Clear all data
   */
  clear(): void {
    this.dataSubject.next([]);
  }

  /**
   * Get count of items
   */
  getCount(): number {
    return this.dataSubject.value.length;
  }

  /**
   * Check if item exists by property
   */
  exists(property: keyof T, value: any): boolean {
    return this.dataSubject.value.some(item => item[property] === value);
  }

  /**
   * Get observable of all data
   */
  getData$(): Observable<T[]> {
    return this.data$;
  }
}
