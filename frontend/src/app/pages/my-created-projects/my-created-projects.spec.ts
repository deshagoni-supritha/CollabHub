import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyCreatedProjects } from './my-created-projects';

describe('MyCreatedProjects', () => {
  let component: MyCreatedProjects;
  let fixture: ComponentFixture<MyCreatedProjects>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyCreatedProjects],
    }).compileComponents();

    fixture = TestBed.createComponent(MyCreatedProjects);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
