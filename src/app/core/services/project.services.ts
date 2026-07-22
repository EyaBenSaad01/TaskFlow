import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Project } from '../models/project';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {


  private apiUrl = 'http://localhost:3000/projects';


  constructor(
    private http: HttpClient
  ) {}



getProjects(): Observable<Project[]> {

  const user = JSON.parse(
    localStorage.getItem('user') || 'null'
  );

  console.log("USER ID:", user.id);

  console.log(
    "URL:",
    `${this.apiUrl}?userId=${user.id}`
  );

  return this.http.get<Project[]>(
    `${this.apiUrl}?userId=${user.id}`
  );

}



  createProject(project: Project): Observable<Project> {


    return this.http.post<Project>(
      this.apiUrl,
      project
    );

  }




  updateProject(
    id: string,
    project: Project
  ): Observable<Project> {


    return this.http.put<Project>(
      `${this.apiUrl}/${id}`,
      project
    );

  }




  deleteProject(
    id: string
  ): Observable<void> {


    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );

  }

}