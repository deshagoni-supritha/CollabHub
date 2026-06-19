import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProjectService } from '../../services/project';
import { TeamService } from '../../services/team'; 

import { JoinRequestService }
from '../../services/join-request';

@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects implements OnInit {

  projects: any[] = [];
  joinedProjects: string[] = [];

  constructor(
  private projectService: ProjectService,
  private teamService: TeamService,
  private joinRequestService: JoinRequestService,
  private cdr: ChangeDetectorRef
) {}

  ngOnInit() {

    console.log('Projects component loaded');

    this.projectService.getProjects()
      .subscribe({
        next: (data: any) => {
          
  console.log('DATA RECEIVED:', data);

  this.projects = data;
  const user = JSON.parse(
  localStorage.getItem('user') || '{}'
);

this.teamService
  .getUserProjects(user.id)
  .subscribe((members: any) => {

    this.joinedProjects =
      members.map(
        (m: any) => m.projectId
      );

    console.log(
      'Joined Projects:',
      this.joinedProjects
    );

  });
   this.cdr.detectChanges();
console.log('Length:', this.projects.length);
  console.log('AFTER ASSIGN:', this.projects);

},
        

        error: (err) => {

          console.log('ERROR:', err);

        }

      });

  }
joinProject(projectId: string) {

  const user = JSON.parse(
    localStorage.getItem('user') || '{}'
  );

  const data = {
    projectId,
    userId: user.id
  };

  this.teamService.joinProject(data)
    .subscribe({

      next: () => {

        alert('Joined Project Successfully');

        this.joinedProjects.push(projectId);

      },

      error: (err) => {

  console.log(err);

  alert(
    err.error?.message ||
    'Failed to join project'
  );

}

    });

}
isJoined(projectId: string): boolean {

  return this.joinedProjects.includes(
    projectId
  );

}

requestToJoin(projectId: string) {

  if (this.isJoined(projectId)) {

    alert(
      'You are already a member of this project'
    );

    return;

  }

  const skills = prompt(
    'Enter Your Skills'
  );

  if (!skills) {
    return;
  }

  const user = JSON.parse(
    localStorage.getItem('user') || '{}'
  );

  const data = {
    projectId,
    userId: user.id,
    skills
  };

  this.joinRequestService
    .createRequest(data)
    .subscribe({

      next: () => {

        alert(
          'Request Sent Successfully'
        );

      },

      error: (err) => {

        alert(
          err.error?.message ||
          'Request Failed'
        );

      }

    });

}

}