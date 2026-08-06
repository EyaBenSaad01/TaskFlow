import { Component, OnInit, computed, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { RouterLink } from '@angular/router';

import { ProjectService } from '../../core/services/project.services';
import { Project } from '../../core/models/project';
import { TaskService } from '../../core/services/task.service';
import { Task } from '../../core/models/task';

interface Stat {
  title: string;
  value: number | string;
  route: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [MatCardModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class Dashboard implements OnInit {
  projects = signal<Project[]>([]);

  tasks = signal<Task[]>([]);

  stats = computed<Stat[]>(() => {
    const projects = this.projects();
    const tasks = this.tasks();

    const total = tasks.length;
    const todo = tasks.filter(task => task.status === 'Todo').length;
    const progress = tasks.filter(task => task.status === 'In Progress').length;
    const completed = tasks.filter(task => task.status === 'Done').length;
    const percentage = total === 0 ? '0%' : `${Math.round((completed / total) * 100)}%`;

    return [
      {
        title: 'Projects',
        value: projects.length,
        route: '/projects'
      },
      {
        title: 'Total Tasks',
        value: total,
        route: '/tasks'
      },
      {
        title: 'Todo',
        value: todo,
        route: '/tasks'
      },
      {
        title: 'In Progress',
        value: progress,
        route: '/tasks'
      },
      {
        title: 'Completed',
        value: completed,
        route: '/tasks'
      },
      {
        title: 'Progress %',
        value: percentage,
        route: '/tasks'
      }
    ];
  });

  constructor(
    private projectService: ProjectService,
    private taskService: TaskService
  ) {}

  ngOnInit(): void {
    this.loadProjects();
    this.loadTasks();
  }

  loadProjects(): void {
    this.projectService.getProjects().subscribe({
      next: (data) => {
        console.log('dashboard projects', data);
        this.projects.set(data);
      },
      error: (error) => {
        console.error('Dashboard projects error:', error);
      }
    });
  }

  loadTasks(): void {
    this.taskService.getTasks().subscribe({
      next: (data) => {
        console.log('dashboard tasks', data);
        this.tasks.set(data);
      },
      error: (error) => {
        console.error('Dashboard tasks error:', error);
      }
    });
  }
}