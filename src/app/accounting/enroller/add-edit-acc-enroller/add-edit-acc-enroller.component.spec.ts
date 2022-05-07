import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditAccEnrollerComponent } from './add-edit-acc-enroller.component';

describe('AddEditAccEnrollerComponent', () => {
  let component: AddEditAccEnrollerComponent;
  let fixture: ComponentFixture<AddEditAccEnrollerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddEditAccEnrollerComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddEditAccEnrollerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
