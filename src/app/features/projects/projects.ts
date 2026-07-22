import { Component, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { ReactiveFormsModule, FormControl, FormGroup } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';

import { ProjectService } from '../../core/services/project.services';
import { Project } from '../../core/models/project';


@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [
    MatCardModule,
    MatButtonModule,
    ReactiveFormsModule,
    FormsModule,
    MatSelectModule
  ],
  templateUrl: './projects.html',
  styleUrl: './projects.scss'
})
export class Projects implements OnInit {


  projects: Project[] = [];

  editingProjectId: string | null = null;

  showForm = false;

  isLoading = true;

  searchTerm = '';

  statuses = [
    'In Progress',
    'Completed',
    'Pending'
  ];


  projectForm = new FormGroup({

    name: new FormControl(''),

    description: new FormControl(''),

    status: new FormControl('In Progress')

  });



  constructor(
    private projectService: ProjectService
  ) {}



  ngOnInit(): void {

    this.loadProjects();

  }



  loadProjects(): void {

  this.isLoading = true;

  this.projectService
    .getProjects()
    .subscribe({

      next: (data) => {

        console.log("Projects loaded:", data);

        this.projects = [...data];

        this.isLoading = false;

      },

      error: (error) => {

        console.error(
          "Error loading projects:",
          error
        );

        this.projects = [];

        this.isLoading = false;

      }

    });

}



  filteredProjects(): Project[] {

    return this.projects.filter(project =>

      project.name
        .toLowerCase()
        .includes(
          this.searchTerm.toLowerCase()
        )

      ||

      project.description
        .toLowerCase()
        .includes(
          this.searchTerm.toLowerCase()
        )

    );

  }



  addProject(): void {


    const user = JSON.parse(
      localStorage.getItem('user') || 'null'
    );


    if (!user) {

      console.error(
        "No logged user found"
      );

      return;

    }



    const project: Project = {


      name:
        this.projectForm.value.name ?? '',


      description:
        this.projectForm.value.description ?? '',


      status:
        this.projectForm.value.status ?? 'In Progress',


      userId:
        user.id


    };



    // EDIT

    if (this.editingProjectId) {


      this.projectService
        .updateProject(
          this.editingProjectId,
          project
        )
        .subscribe(() => {


          this.loadProjects();


          this.closeForm();


        });


    }



    // CREATE

    else {


      this.projectService
        .createProject(project)
        .subscribe(() => {


          this.loadProjects();


          this.closeForm();


        });


    }


  }




  editProject(project: Project): void {


    this.showForm = true;


    this.editingProjectId =
      project.id ?? null;



    this.projectForm.patchValue({

      name: project.name,

      description: project.description,

      status: project.status

    });


  }




  deleteProject(id: string): void {


    const confirmed =
      confirm(
        'Are you sure you want to delete this project?'
      );


    if (!confirmed) {

      return;

    }



    this.projectService
      .deleteProject(id)
      .subscribe(() => {


        this.loadProjects();


      });


  }




  resetForm(): void {


    this.editingProjectId = null;


    this.projectForm.reset({

      name: '',

      description: '',

      status: 'In Progress'

    });


  }




  openForm(): void {

    this.showForm = true;

  }



  closeForm(): void {

    this.showForm = false;

    this.resetForm();

  }

showProjects(): void {
  this.showForm = false;
}
}