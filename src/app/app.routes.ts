
import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
    {
        path: 'login',
        loadComponent: () => import('./pages/login.component').then(m => m.LoginComponent),
    },
    {
        path: 'signup',
        loadComponent: () => import('./pages/signup.component').then(m => m.SignupComponent),
    },
    
        {
            path: '',
            component: MainLayoutComponent,
            children: [
                {
                    path: '',
                    redirectTo: 'dashboard',
                    pathMatch: 'full',
                },
                {
                    path: 'dashboard',
                    loadComponent: () => import('./pages/dashboard.component').then(m => m.DashboardComponent),
                },
                {
                    path: 'new-application',
                    loadComponent: () => import('./pages/new-application.component').then(m => m.NewApplicationComponent),
                },
                {
                    path: 'application/:id',
                    loadComponent: () => import('./pages/application-details.component').then(m => m.ApplicationDetailsComponent),
                }
            ],
        }
    ]
