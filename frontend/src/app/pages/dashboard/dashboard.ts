import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { TeamService } from '../../services/team';
import { ProjectService } from '../../services/project';
import { TaskService } from '../../services/task';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  user = JSON.parse(
    localStorage.getItem('user') || '{}'
  );

  joinedCount = 0;
  totalProjects = 0;
  createdProjects = 0;
  
  
  
  constructor(
  private teamService: TeamService,
  private projectService: ProjectService,
  private taskService: TaskService,
  private cdr: ChangeDetectorRef
) {}

  ngOnInit() {

  console.log('User from localStorage:', this.user);

  this.teamService
    .getJoinedCount(this.user.id)
    .subscribe((data: any) => {

  console.log('Count Response:', data);

  this.joinedCount = data.count;

  console.log('joinedCount =', this.joinedCount);

  this.cdr.detectChanges();

});

this.projectService
  .getProjects()
  .subscribe((projects: any) => {

    this.totalProjects = projects.length;

    this.cdr.detectChanges();

  });

this.taskService
  .getTasks()
  .subscribe((tasks: any) => {


  });
  this.projectService
  .getProjectsByOwner(this.user.id)
  .subscribe((data: any) => {

    console.log(
      'Owner Projects:',
      data
    );

    console.log(
      'Created Projects Count:',
      data.length
    );

    this.createdProjects = data.length;

    this.cdr.detectChanges();

  });
}
logout() {

  localStorage.removeItem('token');
  localStorage.removeItem('user');

  window.location.href = '/';

}

}