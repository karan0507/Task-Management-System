import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditEnrollerComponent } from './add-edit-enroller.component';

describe('AddEditEnrollerComponent', () => {
  let component: AddEditEnrollerComponent;
  let fixture: ComponentFixture<AddEditEnrollerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddEditEnrollerComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddEditEnrollerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
