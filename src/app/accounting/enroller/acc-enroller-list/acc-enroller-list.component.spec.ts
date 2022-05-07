import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccEnrollerListComponent } from './acc-enroller-list.component';

describe('AccEnrollerListComponent', () => {
  let component: AccEnrollerListComponent;
  let fixture: ComponentFixture<AccEnrollerListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AccEnrollerListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AccEnrollerListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
