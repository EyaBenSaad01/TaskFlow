import { Component, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { RouterLink } from '@angular/router';

import { ProjectService } from '../../core/services/project.services';
import { Project } from '../../core/models/project';
import { TaskService } from '../../core/services/task.service';
import { Task } from '../../core/models/task';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    MatCardModule,
    RouterLink
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {


  projects: Project[] = [];
  tasks: Task[] = [];   

 stats = [
  {
    title: 'Projects',
    value: 0,
    route: '/projects'
  },
  {
    title: 'Tasks',
    value: 0,
    route: '/tasks'
  },
  {
    title: 'Completed',
    value: 0,
    route: '/tasks'
  },
  {
    title: 'In Progress',
    value: 0,
    route: '/tasks'
  }
];



  constructor(
    private projectService: ProjectService,
    private taskService: TaskService
  ) {}



  ngOnInit(): void {

    this.loadProjects();

  }



  loadProjects(): void {

  this.projectService
    .getProjects()
    .subscribe({

      next: (data) => {

        this.projects = [...data];

        this.stats = [
          {
            title: 'Projects',
            value: data.length,
            route: '/projects'
          },
          {
            title: 'Tasks',
            value: 0,
            route: '/tasks'
          }
        ];

      },

      error: (error) => {

        console.error(
          "Dashboard error:",
          error
        );

      }

    });

}
loadTasks(): void {

  this.taskService
    .getTasks()
    .subscribe(data => {

      this.tasks = data;

      this.stats[1].value = data.length;

      this.stats[2].value =
        data.filter(task => task.status === 'Completed').length;

      this.stats[3].value =
        data.filter(task => task.status === 'In Progress').length;

    });

}
}