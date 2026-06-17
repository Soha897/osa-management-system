import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'login',
    loadComponent: () => import('./login/login.page').then( m => m.LoginPage)
  },
  {
    path: 'signup',
    loadComponent: () => import('./signup/signup.page').then( m => m.SignupPage)
  },
  {
    path: 'student-portal',
    loadComponent: () => import('./student-portal/student-portal.page').then( m => m.StudentPortalPage)
  },
  {
    path: 'student-detail',
    loadComponent: () => import('./student-detail/student-detail.page').then( m => m.StudentDetailPage),
    canActivate: [authGuard]
  },
  {
    path: 'student-list',
    loadComponent: () => import('./student-list/student-list.page').then( m => m.StudentListPage),
    canActivate: [authGuard]
  },
  {
    path: 'complain-panal',
    loadComponent: () => import('./complain-panal/complain-panal.page').then( m => m.ComplainPanalPage),
    canActivate: [authGuard]
  },
  {
    path: 'complain-detail',
    loadComponent: () => import('./complain-detail/complain-detail.page').then( m => m.ComplainDetailPage),
    canActivate: [authGuard]
  },
  {
    path: 'request-panal',
    loadComponent: () => import('./request-panal/request-panal.page').then( m => m.RequestPanalPage),
    canActivate: [authGuard]
  },
  {
    path: 'request-detail',
    loadComponent: () => import('./request-detail/request-detail.page').then( m => m.RequestDetailPage),
    canActivate: [authGuard]
  },
  {
    path: 'event',
    loadComponent: () => import('./event/event.page').then( m => m.EventPage),
    canActivate: [authGuard]
  },
  {
    path: 'notifications',
    loadComponent: () => import('./notifications/notifications.page').then( m => m.NotificationsPage),
    canActivate: [authGuard]
  },
  {
    path: 'displine',
    loadComponent: () => import('./displine/displine.page').then( m => m.DisplinePage),
    canActivate: [authGuard]
  },
  {
    path: 'status',
    loadComponent: () => import('./status/status.page').then( m => m.StatusPage),
    canActivate: [authGuard]
  },
  {
    path: 'admin',
    loadComponent: () => import('./admin/admin.page').then( m => m.AdminPage),
  },
  {
    path: 'admin-panal',
    loadComponent: () => import('./admin-panal/admin-panal.page').then( m => m.AdminPanalPage),
    canActivate: [authGuard]
  },
  {
    path: 'admin-nlp',
    loadComponent: () => import('./admin-nlp/admin-nlp.page').then( m => m.AdminNlpPage),
  },
  
 
];
