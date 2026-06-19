import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TeamService {

  private apiUrl = 'https://collabhub-api-y48g.onrender.com/api/team';

  constructor(private http: HttpClient) {}

  joinProject(data: any) {
    return this.http.post(
      `${this.apiUrl}/join`,
      data
    );
  }

  getMembers() {
    return this.http.get(this.apiUrl);
  }

  getJoinedCount(userId: string) {
  return this.http.get(
    `${this.apiUrl}/count/${userId}`
  );
}

getUserProjects(userId: string) {

  return this.http.get(
    `${this.apiUrl}/user/${userId}`
  );

}
getProjectMemberCount(projectId: string) {

  return this.http.get(
    `${this.apiUrl}/project/${projectId}/count`
  );

}
getProjectMembers(projectId: string) {

  return this.http.get(
    `${this.apiUrl}/project/${projectId}`
  );

}
removeMember(memberId: string) {

  return this.http.delete(
    `${this.apiUrl}/${memberId}`
  );

}
}