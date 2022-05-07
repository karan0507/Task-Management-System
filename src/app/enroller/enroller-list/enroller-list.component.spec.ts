import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnrollerListComponent } from './enroller-list.component';

describe('EnrollerListComponent', () => {
  let component: EnrollerListComponent;
  let fixture: ComponentFixture<EnrollerListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EnrollerListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EnrollerListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
