import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { Dashboard } from './features/dashboard/dashboard';
import{ authGuard } from './core/guards/auth-guard';  
import { Projects } from './features/projects/projects';
import { Register } from './features/auth/register/register';
export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: Login
  },

  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard]
  },
  {
  path: 'projects',
  component: Projects,
  canActivate: [authGuard]
  },
  {
    path: 'register',
    component: Register
  }
];