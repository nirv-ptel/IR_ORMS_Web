import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layout/main-layout/main-layout').then(m => m.MainLayoutComponent),
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./pages/dashboard/dashboard').then(m => m.DashboardComponent)
      },
      {
        path: 'catering',
        loadComponent: () =>
          import('./pages/catering/catering').then(m => m.CateringComponent)
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./pages/profile/profile').then(m => m.ProfileComponent)
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./pages/profile/settings/settings').then(m => m.SettingsComponent)
      },
      {
        path: 'task',
        loadComponent: () =>
          import('./pages/task/task').then(m => m.TaskComponent)
      },
      {
        path: 'freight',
        loadComponent: () =>
          import('./pages/freight/freight').then(m => m.FreightComponent)
      },
      {
        path: 'coaching',
        loadComponent: () =>
          import('./pages/coaching/coaching').then(m => m.CoachingComponent)
      },
      {
        path: 'parcel',
        loadComponent: () =>
          import('./pages/parcel/parcel').then(m => m.ParcelComponent)
      },
      {
        path: 'pay-park',
        loadComponent: () =>
          import('./pages/pay-park/pay-park').then(m => m.PayParkComponent)
      },
      {
        path: 'nfr',
        loadComponent: () =>
          import('./pages/nfr/nfr').then(m => m.NfrComponent)
      },
      {
        path: 'ticket-management',
        loadComponent: () =>
          import('./pages/ticket-management/ticket-management').then(m => m.TicketManagementComponent)
      },
      {
        path: 'coaching-analytics',
        loadComponent: () =>
          import('./pages/coaching-analytics/coaching-analytics').then(m => m.CoachingAnalyticsComponent)
      },
      {
        path: 'parcel-analytics',
        loadComponent: () =>
          import('./pages/parcel-analytics/parcel-analytics').then(m => m.ParcelAnalyticsComponent)
      },
      {
        path: 'freight-analytics',
        loadComponent: () =>
          import('./pages/freight-analytics/freight-analytics').then(m => m.FreightAnalyticsComponent)
      },
      {
        path: 'catering-analytics',
        loadComponent: () =>
          import('./pages/catering-analytics/catering-analytics').then(m => m.CateringAnalyticsComponent)
      },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./auth/login/login').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./auth/register/register').then(m => m.RegisterComponent)
  },
  {
    path: 'forgot-password',
    loadComponent: () =>
      import('./auth/forgot-password/forgot-password').then(m => m.ForgotPasswordComponent)
  },
  {
    path: 'reset-password',
    loadComponent: () =>
      import('./auth/reset-password/reset-password').then(m => m.ResetPasswordComponent)
  }
];
