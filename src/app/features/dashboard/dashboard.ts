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
      title: 'Total Tasks',
      value: 0,
      route: '/tasks'
    },

    {
      title: 'Todo',
      value: 0,
      route: '/tasks'
    },

    {
      title: 'In Progress',
      value: 0,
      route: '/tasks'
    },

    {
      title: 'Completed',
      value: 0,
      route: '/tasks'
    },

    {
      title: 'Progress %',
      value: '0%',
      route: '/tasks'
    }

  ];



  constructor(
    private projectService: ProjectService,
    private taskService: TaskService
  ) {}



  ngOnInit(): void {
    console.log("DASHBOARD LOADED");
    this.loadProjects();

    this.loadTasks();

  }



  loadProjects(): void {

    this.projectService
      .getProjects()
      .subscribe({

        next: (data) => {

          this.projects = data;

          this.stats[0].value = data.length;

        },

        error: (error) => {

          console.error(
            "Dashboard projects error:",
            error
          );

        }

      });

  }




  loadTasks(): void {

    this.taskService
      .getTasks()
      .subscribe({

        next: (data) => {

          this.tasks = data;


          const total = data.length;


          const todo =
            data.filter(
              task => task.status === 'Todo'
            ).length;



          const progress =
            data.filter(
              task => task.status === 'In Progress'
            ).length;



          const completed =
            data.filter(
              task => task.status === 'Done'
            ).length;



          const percentage =
            total === 0
            ? 0
            : Math.round(
                (completed / total) * 100
              );



          this.stats[1].value = total;

          this.stats[2].value = todo;

          this.stats[3].value = progress;

          this.stats[4].value = completed;

          this.stats[5].value = percentage + '%';


        },


        error: (error) => {

          console.error(
            "Dashboard tasks error:",
            error
          );

        }


      });

  }


}