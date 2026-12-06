import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormControl, FormGroup, Validators} from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { TaskService } from '../../core/services/task.service';
import { Task } from '../../core/models/task';
import { CommonModule } from '@angular/common';
import { ProjectService } from '../../core/services/project.services';
import { Project } from '../../core/models/project';
import { CdkDragDrop, transferArrayItem } from '@angular/cdk/drag-drop'; 
type TaskStatus = 'Todo' | 'In Progress' | 'Done';
@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    DragDropModule,
    CommonModule,
  ],
  templateUrl: './tasks.html',
  styleUrls: ['./tasks.scss']
})
export class Tasks implements OnInit {
  tasks: Task[] = [];  
  

  columns: { title: string; status: TaskStatus }[] = [

  {
    title: 'Todo',
    status: 'Todo'
  },

  {
    title: 'In Progress',
    status: 'In Progress'
  },

  {
    title: 'Done',
    status: 'Done'
  }

];

  drop(
  event: CdkDragDrop<Task[]>,
  newStatus: TaskStatus
): void {

  const task = event.item.data as Task;

  task.status = newStatus;


  if (task.id) {

    this.taskService
      .updateTask(task.id, task)
      .subscribe(() => {

        this.loadTasks();

      });

  }

}
  projects: Project[] = [];

  editingTaskId: string | null = null;

  showForm = false;



  taskForm = new FormGroup({

  title: new FormControl('', [
    Validators.required,
    Validators.minLength(3)
  ]),

  description: new FormControl('', [
    Validators.required
  ]),

  projectId: new FormControl('', [
    Validators.required
  ]),

  status: new FormControl('Todo', [
    Validators.required
  ]),

  priority: new FormControl('Medium', [
    Validators.required
  ]),

  dueDate: new FormControl('', [
    Validators.required
  ])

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
    if (this.taskForm.invalid) {

  this.taskForm.markAllAsTouched();

  return;

}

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
        this.taskForm.value.status as 'Todo' | 'In Progress' | 'Done',


      priority:
        this.taskForm.value.priority as 'Low' | 'Medium' | 'High',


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