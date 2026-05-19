import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type AppTheme = 'dark' | 'light';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly STORAGE_KEY = 'ir-orms-theme';
  private readonly _theme = new BehaviorSubject<AppTheme>(this._loadTheme());

  readonly theme$ = this._theme.asObservable();

  get currentTheme(): AppTheme {
    return this._theme.value;
  }

  get isDark(): boolean {
    return this._theme.value === 'dark';
  }

  constructor() {
    this._applyTheme(this._theme.value);
  }

  toggleTheme(): void {
    const next: AppTheme = this._theme.value === 'dark' ? 'light' : 'dark';
    this._theme.next(next);
    this._applyTheme(next);
    localStorage.setItem(this.STORAGE_KEY, next);
  }

  setTheme(theme: AppTheme): void {
    this._theme.next(theme);
    this._applyTheme(theme);
    localStorage.setItem(this.STORAGE_KEY, theme);
  }

  private _loadTheme(): AppTheme {
    const saved = localStorage.getItem(this.STORAGE_KEY) as AppTheme | null;
    if (saved === 'dark' || saved === 'light') return saved;
    // Default: dark (app ना default jem)
    return 'dark';
  }

  private _applyTheme(theme: AppTheme): void {
    document.documentElement.setAttribute('data-theme', theme);
  }
}
