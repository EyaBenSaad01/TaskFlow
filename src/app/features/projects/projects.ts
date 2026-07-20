import { Component, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { ReactiveFormsModule, FormControl, FormGroup } from '@angular/forms';
import { FormsModule } from '@angular/forms';

import { ProjectService } from '../../core/services/project.services';
import { Project } from '../../core/models/project';


@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [
    MatCardModule,
    MatButtonModule,
    ReactiveFormsModule,
    FormsModule
  ],
  templateUrl: './projects.html',
  styleUrl: './projects.scss'
})
export class Projects implements OnInit {


  projects: Project[] = [];

  editingProjectId: string | null = null;

  isLoading = true;

  searchTerm = '';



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

        this.isLoading = false;

      });

  }




  filteredProjects(): Project[] {

    return this.projects.filter(project =>

      project.name
        .toLowerCase()
        .includes(this.searchTerm.toLowerCase())

      ||

      project.description
        .toLowerCase()
        .includes(this.searchTerm.toLowerCase())

    );

  }





  addProject() {


    const user = JSON.parse(
      localStorage.getItem('user') || 'null'
    );


    const project: Project = {


      name: this.projectForm.value.name ?? '',


      description: this.projectForm.value.description ?? '',


      status: this.projectForm.value.status ?? 'In Progress',


      userId: user.id


    };





    // UPDATE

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




    // CREATE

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


    this.editingProjectId =
      project.id ?? null;



    this.projectForm.patchValue({

      name: project.name,

      description: project.description,

      status: project.status

    });


  }







  deleteProject(id: string) {


    const confirmed = confirm(
      'Are you sure you want to delete this project?'
    );


    if (!confirmed) {

      return;

    }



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