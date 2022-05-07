import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataOperatorListComponent } from './data-operator-list.component';

describe('DataOperatorListComponent', () => {
  let component: DataOperatorListComponent;
  let fixture: ComponentFixture<DataOperatorListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DataOperatorListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DataOperatorListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
