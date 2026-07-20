import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Project } from '../models/project';


@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  private apiUrl = 'http://localhost:3000/projects';


  constructor(private http: HttpClient) {}


  getProjects() {

    return this.http.get<Project[]>(this.apiUrl);

  }


  createProject(project: Project) {

    return this.http.post<Project>(
      this.apiUrl,
      project
    );

  }


  updateProject(id: string, project: Project) {

    return this.http.put<Project>(
      `${this.apiUrl}/${id}`,
      project
    );

  }


  deleteProject(id: string) {

    return this.http.delete(
      `${this.apiUrl}/${id}`
    );

  }
  logout() {
  localStorage.removeItem('token');
}

}