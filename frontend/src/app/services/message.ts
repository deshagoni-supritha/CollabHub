import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class MessageService {

  private apiUrl =
    'https://collabhub-api-y48g.onrender.com/api/messages';

  constructor(
    private http: HttpClient
  ) {}

  getMessages(projectId: string) {

    return this.http.get(
      `${this.apiUrl}/${projectId}`
    );

  }

  sendMessage(data: any) {

    return this.http.post(
      this.apiUrl,
      data
    );

  }

}