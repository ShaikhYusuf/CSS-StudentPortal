import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';

export const routes: Routes = [

  { path: 'auth', component: LoginComponent },

  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/home/home').then(m => m.Home)
      },
      {
        path: 'assignments',
        loadChildren: () => import('./features/assignments/assignments.module').then(m => m.AssignmentsModule)
      },
      {
        path: 'attendance',
        loadChildren: () => import('./features/attendance/attendance.module').then(m => m.AttendanceModule)
      },
      {
        path: 'courses',
        loadChildren: () => import('./features/courses/courses.module').then(m => m.CoursesModule)
      },
      {
        path: 'fees',
        loadChildren: () => import('./features/fees/fees.module').then(m => m.FeesModule)
      },
      {
        path: 'marks',
        loadChildren: () => import('./features/marks/marks.module').then(m => m.MarksModule)
      },
      {
        path: 'notices',
        loadChildren: () => import('./features/notices/notices.module').then(m => m.NoticesModule)
      },
      {
        path: 'profile',
        loadChildren: () => import('./features/profile/profile.module').then(m => m.ProfileModule)
      },
      {
        path: 'timetable',
        loadChildren: () => import('./features/timetable/timetable.module').then(m => m.TimetableModule)
      },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },

  { path: '**', redirectTo: 'auth' }

];
