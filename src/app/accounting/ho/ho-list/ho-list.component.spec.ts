import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HoListComponent } from './ho-list.component';

describe('HoListComponent', () => {
  let component: HoListComponent;
  let fixture: ComponentFixture<HoListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HoListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HoListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
