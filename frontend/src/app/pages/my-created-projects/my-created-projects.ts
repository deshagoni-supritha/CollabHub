import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProjectService } from '../../services/project';
import { ChangeDetectorRef } from '@angular/core';
import { TeamService } from '../../services/team';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-my-created-projects',
  imports: [CommonModule, RouterLink],
  templateUrl: './my-created-projects.html',
  styleUrl: './my-created-projects.css'
})
export class MyCreatedProjects implements OnInit {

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

    this.projectService
  .getProjectsByOwner(user.id)
  .subscribe((data: any) => {

    console.log(
      'Created Projects:',
      data
    );

   this.projects = data;

this.projects.forEach((project: any) => {

  this.teamService
    .getProjectMemberCount(project._id)
    .subscribe((res: any) => {

      project.memberCount = res.count;

      this.cdr.detectChanges();

    });

});

console.log('Projects Length:', this.projects.length);

this.cdr.detectChanges();

  });

  }

}