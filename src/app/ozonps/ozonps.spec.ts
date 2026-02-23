import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ozonps } from './ozonps';

describe('Ozonps', () => {
  let component: Ozonps;
  let fixture: ComponentFixture<Ozonps>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Ozonps]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ozonps);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
