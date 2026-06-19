import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  private apiUrl = 'http://localhost:5000/api/projects';

  constructor(private http: HttpClient) {}

  createProject(projectData: any) {
    return this.http.post(this.apiUrl, projectData);
  }

  getProjects() {
    return this.http.get(this.apiUrl);
  }
  getProjectsByOwner(userId: string) {

  return this.http.get(
    `${this.apiUrl}/owner/${userId}`
  );

}
getProjectById(id: string) {

  return this.http.get(
    `${this.apiUrl}/${id}`
  );

}
}