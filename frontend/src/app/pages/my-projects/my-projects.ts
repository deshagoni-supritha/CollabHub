import { Component, OnInit } from '@angular/core';
import { CommonModule} from '@angular/common';

import { ProjectService } from '../../services/project';
import { TeamService } from '../../services/team';
import { ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-my-projects',
  imports: [CommonModule,   RouterLink],
  templateUrl: './my-projects.html',
  styleUrl: './my-projects.css'
})
export class MyProjects implements OnInit {

  projects: any[] = [];

  constructor(
  private projectService: ProjectService,
  private teamService: TeamService,
  private cdr: ChangeDetectorRef
) {}

  ngOnInit() {

    const user = JSON.parse(
      localStorage.getItem('user') || '{}'
    );

    this.teamService
      .getUserProjects(user.id)
      .subscribe((members: any) => {

        const joinedIds =
          members.map(
            (m: any) => m.projectId
          );

        this.projectService
          .getProjects()
          .subscribe((projects: any) => {

            console.log('Joined IDs:', joinedIds);

console.log('All Projects:', projects);

this.projects =
  projects.filter(
    (p: any) =>
      joinedIds.includes(p._id)
  );
this.cdr.detectChanges();
console.log(
  'Filtered Projects:',
  this.projects
);

          });

      });

  }

}