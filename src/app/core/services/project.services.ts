import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Project } from '../models/project';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {


 private apiUrl = 'http://localhost:8080/api/projects';

  constructor(
    private http: HttpClient
  ) {}



/*getProjects(): Observable<Project[]> {

  const user = JSON.parse(
    localStorage.getItem('user') || 'null'
  );
  return this.http.get<Project[]>(
    `${this.apiUrl}?userId=${user.id}`
  );

}*/

getProjects(): Observable<Project[]> {
  return this.http.get<Project[]>(this.apiUrl);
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