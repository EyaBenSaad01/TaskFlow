import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormControl, FormGroup } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

import { TaskService } from '../../core/services/task.service';
import { Task } from '../../core/models/task';

import { ProjectService } from '../../core/services/project.services';
import { Project } from '../../core/models/project';


@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule
  ],
  templateUrl: './tasks.html',
  styleUrl: './tasks.scss'
})
export class Tasks implements OnInit {


  tasks: Task[] = [];

  projects: Project[] = [];

  editingTaskId: string | null = null;

  showForm = false;



  taskForm = new FormGroup({

    title: new FormControl(''),

    description: new FormControl(''),

    projectId: new FormControl(''),

    status: new FormControl('Todo'),

    priority: new FormControl('Medium'),

    dueDate: new FormControl('')

  });



  constructor(
    private taskService: TaskService,
    private projectService: ProjectService
  ) {}



  ngOnInit(): void {

    this.loadTasks();

    this.loadProjects();

  }



  loadTasks(): void {

    this.taskService
      .getTasks()
      .subscribe({

        next: (data) => {

          this.tasks = [...data];

          console.log(
            "Tasks loaded:",
            this.tasks
          );

        },

        error: (error) => {

          console.error(
            "Error loading tasks:",
            error
          );

        }

      });

  }



  loadProjects(): void {

    this.projectService
      .getProjects()
      .subscribe({

        next: (data) => {

          this.projects = [...data];

          console.log(
            "Projects loaded:",
            this.projects
          );

        },

        error: (error) => {

          console.error(
            "Error loading projects:",
            error
          );

        }

      });

  }




  openForm(): void {

    this.showForm = true;

  }



  closeForm(): void {

    this.showForm = false;

    this.resetForm();

  }




  addTask(): void {


    const user = JSON.parse(
      localStorage.getItem('user') || 'null'
    );


    if (!user) {

      console.error(
        "No logged user"
      );

      return;

    }



    const task: Task = {


      title:
        this.taskForm.value.title ?? '',


      description:
        this.taskForm.value.description ?? '',


      status:
        this.taskForm.value.status ?? 'Todo',


      priority:
        this.taskForm.value.priority ?? 'Medium',


      dueDate:
        this.taskForm.value.dueDate ?? '',


      projectId:
        this.taskForm.value.projectId ?? '',


      userId:
        user.id

    };



    // UPDATE

    if (this.editingTaskId) {


      this.taskService
        .updateTask(
          this.editingTaskId,
          task
        )
        .subscribe(() => {


          this.loadTasks();

          this.closeForm();


        });


    }



    // CREATE

    else {


      this.taskService
        .createTask(task)
        .subscribe(() => {


          this.loadTasks();

          this.closeForm();


        });


    }


  }





  editTask(task: Task): void {


    this.showForm = true;


    this.editingTaskId =
      task.id ?? null;



    this.taskForm.patchValue({

      title: task.title,

      description: task.description,

      projectId: task.projectId,

      status: task.status,

      priority: task.priority,

      dueDate: task.dueDate

    });


  }





  deleteTask(id: string): void {


    this.taskService
      .deleteTask(id)
      .subscribe(() => {


        this.loadTasks();


      });


  }





  resetForm(): void {


    this.editingTaskId = null;


    this.taskForm.reset({

      title: '',

      description: '',

      projectId: '',

      status: 'Todo',

      priority: 'Medium',

      dueDate: ''

    });


  }





  getTasksByStatus(status: string): Task[] {


    return this.tasks.filter(

      task => task.status === status

    );


  }


}