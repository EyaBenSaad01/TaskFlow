import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card'
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
  RouterLink,
  MatCardModule
 
],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {

  stats = [
  {
    title: 'Projects',
    value: 5,
    route: '/projects'
  },
  {
    title: 'Tasks',
    value: 12,
    route: '/tasks'
  },
  {
    title: 'Completed',
    value: 8,
    route: '/tasks'
  }
];
  

}