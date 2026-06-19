import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Router } from '@angular/router';
import { ProjectService } from '../../services/project';

@Component({
  selector: 'app-create-project',
  imports: [ReactiveFormsModule],
  templateUrl: './create-project.html',
  styleUrl: './create-project.css'
})
export class CreateProject {

  projectForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private projectService: ProjectService,
    private router: Router
  ) {

    this.projectForm = this.fb.group({
  title: ['', Validators.required],
  description: ['', Validators.required],
  skills: ['', Validators.required],
  maxMembers: [5, Validators.required]
});

  }

  onSubmit() {

  const user = JSON.parse(
    localStorage.getItem('user') || '{}'
  );

  const projectData = {

    ...this.projectForm.value,

    owner: user.id

  };
console.log(projectData);
  this.projectService.createProject(
    projectData
  ).subscribe({

    next: () => {

      alert('Project Created Successfully');

      this.router.navigate(['/projects']);

    },

    error: (err) => {

      console.log(err);

    }

  });

}

}