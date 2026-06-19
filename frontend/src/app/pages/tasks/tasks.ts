import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';
import { CommonModule } from '@angular/common';

import { TaskService } from '../../services/task';

@Component({
  selector: 'app-tasks',
  imports: [CommonModule],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css'
})
export class Tasks implements OnInit {

  tasks: any[] = [];

  constructor(
  private taskService: TaskService,
  private cdr: ChangeDetectorRef
) {}

  ngOnInit() {

  console.log('Tasks page loaded');

  this.taskService
    .getTasks()
    .subscribe({

      next: (data: any) => {

        console.log('TASK DATA:', data);

        this.tasks = data;
        this.cdr.detectChanges();

        console.log('AFTER ASSIGN:', this.tasks);

      },

      error: (err) => {

        console.log('TASK ERROR:', err);

      }

    });

}
updateStatus(task: any) {

  let newStatus = '';

  if (task.status === 'Pending') {

    newStatus = 'In Progress';

  } else if (task.status === 'In Progress') {

    newStatus = 'Completed';

  } else {

    return;

  }

  this.taskService
    .updateStatus(task._id, newStatus)
    .subscribe(() => {

      task.status = newStatus;

      this.cdr.detectChanges();

    });

}

}