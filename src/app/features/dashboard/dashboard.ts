import { Component, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { RouterLink } from '@angular/router';

import { ProjectService } from '../../core/services/project.services';
import { Project } from '../../core/models/project';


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
    }
  ];



  constructor(
    private projectService: ProjectService
  ) {}



  ngOnInit(): void {

    this.loadProjects();

  }



  loadProjects(): void {

    this.projectService
      .getProjects()
      .subscribe(data => {

        this.projects = data;

        this.stats[0].value = this.projects.length;

      });

  }


}