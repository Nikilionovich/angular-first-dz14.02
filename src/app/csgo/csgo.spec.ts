import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Csgo } from './csgo';

describe('Csgo', () => {
  let component: Csgo;
  let fixture: ComponentFixture<Csgo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Csgo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Csgo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
