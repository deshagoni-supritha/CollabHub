import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

import { TeamService } from '../../services/team';
import { ProjectService } from '../../services/project';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-project-members',
  imports: [CommonModule, RouterModule],
  templateUrl: './project-members.html',
  styleUrl: './project-members.css'
})
export class ProjectMembers implements OnInit {

  members: any[] = [];
  project: any;
  isOwner = false;
  constructor(
    private route: ActivatedRoute,
    private teamService: TeamService,
    private projectService: ProjectService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {

    const projectId =
      this.route.snapshot.paramMap.get('id');

    this.projectService
      .getProjectById(projectId!)
      .subscribe((data: any) => {

        this.project = data;

const user = JSON.parse(
  localStorage.getItem('user') || '{}'
);

this.isOwner =
  data.owner?._id === user.id;

this.cdr.detectChanges();

      });

    this.teamService
      .getProjectMembers(projectId!)
      .subscribe((data: any) => {

        this.members = data;

        console.log(
          'Project Members:',
          data
        );

        this.cdr.detectChanges();

      });

  }

  removeMember(memberId: string) {

    if (
      !confirm(
        'Remove this member from project?'
      )
    ) {
      return;
    }

    this.teamService
      .removeMember(memberId)
      .subscribe({

        next: () => {

          alert(
            'Member Removed Successfully'
          );

          this.members =
            this.members.filter(
              m => m._id !== memberId
            );

          this.cdr.detectChanges();

        },

        error: (err) => {

          console.log(err);

        }

      });

  }

}