import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

import { JoinRequestService }
from '../../services/join-request';

@Component({
  selector: 'app-project-applicants',
  imports: [CommonModule],
  templateUrl: './project-applicants.html',
  styleUrl: './project-applicants.css'
})
export class ProjectApplicants
implements OnInit {

  applicants: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private joinRequestService: JoinRequestService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {

    const projectId =
      this.route.snapshot.paramMap.get('id');

    this.joinRequestService
      .getRequests(projectId!)
      .subscribe((data: any) => {

        console.log(
          'Applicants:',
          data
        );

        this.applicants = data;

        console.log(
          'Applicants Length:',
          this.applicants.length
        );

        this.cdr.detectChanges();

      });

  }

  accept(id: string) {

    this.joinRequestService
      .acceptRequest(id)
      .subscribe(() => {

        const applicant =
          this.applicants.find(
            a => a._id === id
          );

        if (applicant) {

          applicant.status =
            'Approved';

        }

        this.cdr.detectChanges();

      });

  }

  reject(id: string) {

    this.joinRequestService
      .rejectRequest(id)
      .subscribe(() => {

        const applicant =
          this.applicants.find(
            a => a._id === id
          );

        if (applicant) {

          applicant.status =
            'Rejected';

        }

        this.cdr.detectChanges();

      });

  }

}