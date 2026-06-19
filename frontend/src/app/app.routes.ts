import { Routes } from '@angular/router';

import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Dashboard } from './pages/dashboard/dashboard';
import { Projects } from './pages/projects/projects';
import { CreateProject } from './pages/create-project/create-project';
import { Tasks } from './pages/tasks/tasks';
import { CreateTask } from './pages/create-task/create-task';
import { authGuard } from './guards/auth-guard';
import { Upload } from './pages/upload/upload';
import { MyProjects } from './pages/my-projects/my-projects';
import { MyCreatedProjects } from './pages/my-created-projects/my-created-projects';
import { ProjectMembers } from './pages/project-members/project-members';
import { ProjectApplicants } from './pages/project-applicants/project-applicants';
import { MyRequests } from './pages/my-requests/my-requests';

export const routes: Routes = [
  {
    path: '',
    component: Login
  },
  {
    path: 'register',
    component: Register
  },
  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard]
  },
  {
    path: 'projects',
    component: Projects,
    canActivate: [authGuard]
  },
  {
    path: 'create-project',
    component: CreateProject,
    canActivate: [authGuard]
  },
  {
    path: 'tasks',
    component: Tasks,
    canActivate: [authGuard]
  },
  {
    path: 'create-task',
    component: CreateTask,
    canActivate: [authGuard]
  },
  {
  path: 'upload',
  component: Upload,
  canActivate: [authGuard]
},
{
  path: 'my-projects',
  component: MyProjects
},
{
  path: 'my-created-projects',
  component: MyCreatedProjects
},
{
  path: 'project-members/:id',
  component: ProjectMembers
}, 
{
  path: 'project-applicants/:id',
  component: ProjectApplicants
},
{
  path: 'my-requests',
  component: MyRequests
}
];