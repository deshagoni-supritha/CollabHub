import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class JoinRequestService {

  private apiUrl =
    'http://localhost:5000/api/join-requests';

  constructor(
    private http: HttpClient
  ) {}

  createRequest(data: any) {

    return this.http.post(
      this.apiUrl,
      data
    );

  }

  getRequests(projectId: string) {

    return this.http.get(
      `${this.apiUrl}/project/${projectId}`
    );

  }

  acceptRequest(id: string) {

  return this.http.put(
    `${this.apiUrl}/accept/${id}`,
    {}
  );

}

rejectRequest(id: string) {

  return this.http.put(
    `${this.apiUrl}/reject/${id}`,
    {}
  );

}

getUserRequests(userId: string) {

  return this.http.get(
    `${this.apiUrl}/user/${userId}`
  );

}

}