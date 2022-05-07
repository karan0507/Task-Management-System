import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnrollerVotesComponent } from './enroller-votes.component';

describe('EnrollerVotesComponent', () => {
  let component: EnrollerVotesComponent;
  let fixture: ComponentFixture<EnrollerVotesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EnrollerVotesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EnrollerVotesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
