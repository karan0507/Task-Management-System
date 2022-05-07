import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditAssemblyComponent } from './add-edit-assembly.component';

describe('AddEditAssemblyComponent', () => {
  let component: AddEditAssemblyComponent;
  let fixture: ComponentFixture<AddEditAssemblyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddEditAssemblyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddEditAssemblyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
