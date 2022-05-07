import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditLoksabhaComponent } from './add-edit-loksabha.component';

describe('AddEditLoksabhaComponent', () => {
  let component: AddEditLoksabhaComponent;
  let fixture: ComponentFixture<AddEditLoksabhaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddEditLoksabhaComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddEditLoksabhaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
