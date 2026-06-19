import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { JoinRequestService }
from '../../services/join-request';

@Component({
  selector: 'app-my-requests',
  imports: [CommonModule],
  templateUrl: './my-requests.html',
  styleUrl: './my-requests.css'
})
export class MyRequests
implements OnInit {

  requests: any[] = [];

  constructor(
    private joinRequestService:
      JoinRequestService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {

    const user = JSON.parse(
      localStorage.getItem('user') || '{}'
    );

    console.log(
      'Current User:',
      user
    );

    this.joinRequestService
      .getUserRequests(user.id)
      .subscribe((data: any) => {

        console.log(
          'My Requests:',
          data
        );

        this.requests = data;

        console.log(
          'Requests Length:',
          this.requests.length
        );

        this.cdr.detectChanges();

      });

  }

}