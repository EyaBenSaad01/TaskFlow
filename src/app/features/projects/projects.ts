import { Component, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ReactiveFormsModule, FormControl, FormGroup } from '@angular/forms';

import { ProjectService } from '../../core/services/project.services';
import { Project } from '../../core/models/project';


@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    ReactiveFormsModule
  ],
  templateUrl: './projects.html',
  styleUrl: './projects.scss'
})
export class Projects implements OnInit {


  projects: Project[] = [];

  editingProjectId: string | null = null;



  projectForm = new FormGroup({

    name: new FormControl(''),

    description: new FormControl(''),

    status: new FormControl('In Progress')

  });



  constructor(
    private projectService: ProjectService
  ) {}



  ngOnInit() {

    this.loadProjects();

  }



  loadProjects() {

    this.projectService
      .getProjects()
      .subscribe(data => {

        this.projects = data;

      });

  }



  addProject() {


    const project: Project = {

      name: this.projectForm.value.name ?? '',

      description: this.projectForm.value.description ?? '',

      status: this.projectForm.value.status ?? 'In Progress'

    };



    // UPDATE MODE

    if (this.editingProjectId) {


      this.projectService
        .updateProject(
          this.editingProjectId,
          project
        )
        .subscribe(updatedProject => {


          const index =
            this.projects.findIndex(
              p => p.id === updatedProject.id
            );


          this.projects[index] = updatedProject;


          this.resetForm();


        });


    }



    // CREATE MODE

    else {


      this.projectService
        .createProject(project)
        .subscribe(newProject => {


          this.projects.push(newProject);


          this.resetForm();


        });


    }


  }




  editProject(project: Project) {


    this.editingProjectId = project.id ?? null;


    this.projectForm.patchValue({

      name: project.name,

      description: project.description,

      status: project.status

    });


  }




  deleteProject(id: string) {


    this.projectService
      .deleteProject(id)
      .subscribe(() => {


        this.projects =
          this.projects.filter(
            project => project.id !== id
          );


      });


  }




  resetForm() {


    this.editingProjectId = null;


    this.projectForm.reset({

      name: '',

      description: '',

      status: 'In Progress'

    });


  }


}