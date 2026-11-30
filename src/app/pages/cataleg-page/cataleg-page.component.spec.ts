import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CatalegPage } from './cataleg-page.component';
import { provideRouter } from '@angular/router';

describe('CatalegPage', () => {
  let component: CatalegPage;
  let fixture: ComponentFixture<CatalegPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CatalegPage],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(CatalegPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render title', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent)
      .toContain('Catàleg de videojocs');
  });
});