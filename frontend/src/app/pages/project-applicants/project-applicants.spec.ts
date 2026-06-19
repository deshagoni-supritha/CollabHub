import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectApplicants } from './project-applicants';

describe('ProjectApplicants', () => {
  let component: ProjectApplicants;
  let fixture: ComponentFixture<ProjectApplicants>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectApplicants],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectApplicants);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
