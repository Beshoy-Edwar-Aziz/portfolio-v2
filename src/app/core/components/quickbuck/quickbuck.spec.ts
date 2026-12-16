import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Quickbuck } from './quickbuck';

describe('Quickbuck', () => {
  let component: Quickbuck;
  let fixture: ComponentFixture<Quickbuck>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Quickbuck],
    }).compileComponents();

    fixture = TestBed.createComponent(Quickbuck);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
