import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DisplayTodoApp } from './display-todo-app';

describe('DisplayTodoApp', () => {
  let component: DisplayTodoApp;
  let fixture: ComponentFixture<DisplayTodoApp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DisplayTodoApp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DisplayTodoApp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
