import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Elevatecommerce } from './elevatecommerce';

describe('Elevatecommerce', () => {
  let component: Elevatecommerce;
  let fixture: ComponentFixture<Elevatecommerce>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Elevatecommerce],
    }).compileComponents();

    fixture = TestBed.createComponent(Elevatecommerce);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
