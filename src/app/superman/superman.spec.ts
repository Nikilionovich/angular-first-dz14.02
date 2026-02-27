import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Superman } from './superman';

describe('Superman', () => {
  let component: Superman;
  let fixture: ComponentFixture<Superman>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Superman]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Superman);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
