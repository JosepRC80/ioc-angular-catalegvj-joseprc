import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  styleUrl: './app.component.scss',
  templateUrl: './app.component.html',
})
export class App {
  private router = inject(Router);

  get titolRuta(): string {
    return this.router.routerState.snapshot.root.firstChild?.title ?? '';
  }
}

/**
 * inject(Router)       permet accedir al servei de navegació
 * get titolRuta()      permet consultar el títol actual
 * routerState.snapshot representa l'estat actual de la navegació
 * firstChild?.title    obté el títol de la ruta activa en al nostra estructura de rutes planes
 * ?? ''                Retorna una cadena buida si no hi ha títol
 */