import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

import { Router } from '@angular/router';
import { TaskService } from '../../services/task';

@Component({
  selector: 'app-create-task',
  imports: [ReactiveFormsModule],
  templateUrl: './create-task.html',
  styleUrl: './create-task.css'
})
export class CreateTask {

  taskForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private router: Router
  ) {

    this.taskForm = this.fb.group({
      title: ['', Validators.required],
      status: ['Pending']
    });

  }

  onSubmit() {

    this.taskService
      .createTask(this.taskForm.value)
      .subscribe({

        next: () => {

          alert('Task Created');

          this.router.navigate(['/tasks']);

        },

        error: (err) => {

          console.log(err);

        }

      });

  }

}