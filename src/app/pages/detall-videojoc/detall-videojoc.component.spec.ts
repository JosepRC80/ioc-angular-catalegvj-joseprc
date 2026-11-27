import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetallVideojoc } from './detall-videojoc.component';


describe('DetallVideojoc', () => {
  let component: DetallVideojoc;
  let fixture: ComponentFixture<DetallVideojoc>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetallVideojoc],
    }).compileComponents();

    fixture = TestBed.createComponent(DetallVideojoc);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
