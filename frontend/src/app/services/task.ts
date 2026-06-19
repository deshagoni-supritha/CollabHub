import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private apiUrl = 'https://collabhub-api-y48g.onrender.com/api/tasks';

  constructor(private http: HttpClient) {}

  createTask(taskData: any) {
    return this.http.post(this.apiUrl, taskData);
  }

  getTasks() {
    return this.http.get(this.apiUrl);
  }

  updateTask(id: string, data: any) {
    return this.http.put(
      `${this.apiUrl}/${id}`,
      data
    );
  }

  updateStatus(id: string, status: string) {

  return this.http.put(
    `${this.apiUrl}/${id}`,
    { status }
  );

}

}