import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Administracio } from './administracio.component';

describe('Administracio', () => {
  let component: Administracio;
  let fixture: ComponentFixture<Administracio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Administracio],
    }).compileComponents();

    fixture = TestBed.createComponent(Administracio);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
