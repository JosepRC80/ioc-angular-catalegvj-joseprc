import { TestBed } from '@angular/core/testing';
import { App } from './app.component';
import { provideRouter } from '@angular/router';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the navigation menu', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const menu = compiled.querySelector('.menu-principal');

    expect(menu).not.toBeNull();
    expect(menu?.querySelectorAll('a').length).toBe(4);
    expect(menu?.textContent).toContain('Catàleg');
    expect(menu?.textContent).toContain('Preferits');
    expect(menu?.textContent).toContain('Administració');
    expect(menu?.textContent).toContain('Login');
  });
});