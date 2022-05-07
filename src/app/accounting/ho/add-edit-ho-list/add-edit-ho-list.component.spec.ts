import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditHoListComponent } from './add-edit-ho-list.component';

describe('AddEditHoListComponent', () => {
  let component: AddEditHoListComponent;
  let fixture: ComponentFixture<AddEditHoListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddEditHoListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddEditHoListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
