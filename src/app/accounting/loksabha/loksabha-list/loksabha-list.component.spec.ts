import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoksabhaListComponent } from './loksabha-list.component';

describe('LoksabhaListComponent', () => {
  let component: LoksabhaListComponent;
  let fixture: ComponentFixture<LoksabhaListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LoksabhaListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LoksabhaListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
