import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { Dashboard } from './features/dashboard/dashboard';
import { Projects } from './features/projects/projects';
import { Layout } from './layout/layout';
import { authGuard } from './core/guards/auth-guard';
import { Tasks } from './features/tasks/tasks';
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
    path: 'register',
    component: Register
  },

  {
    path: '',
    component: Layout,
    children: [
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
        path: 'tasks',
        component: Tasks,
        canActivate: [authGuard]
      },
      {
  path: 'profile',
  loadComponent: () =>
    import('./features/profile/profile')
    .then(m => m.Profile)
}
    ]
  }

];
