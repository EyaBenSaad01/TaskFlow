import { Routes } from '@angular/router';

import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { Dashboard } from './features/dashboard/dashboard';
import { Projects } from './features/projects/projects';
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
  path: 'dashboard',
  component: Dashboard
},

{
  path: 'projects',
  component: Projects
},import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { ProjectsComponent } from './features/projects/projects.component';
import { TasksComponent } from './features/tasks/tasks.component';
export const routes: Routes = [
    {
  path:'',
  redirectTo:'login',
  pathMatch:'full'
},

{
  path:'login',
  component:LoginComponent
},

{
  path:'register',
  component:RegisterComponent
},

{
  path:'dashboard',
  component:DashboardComponent
},

{
  path:'projects',
  component:ProjectsComponent
},

{
  path:'tasks',
  component:TasksComponent
}
];


{
  path: 'tasks',
  component: Tasks
}

];