import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Autenticacio } from '../../services/autenticacio.service';

@Component({
  selector: 'app-administracio',
  imports: [],
  templateUrl: './administracio.component.html',
  styleUrl: './administracio.component.scss'
})

export class Administracio {

  private readonly autenticacio = inject(Autenticacio);
  private readonly router = inject(Router);

  // Tanquem la sessió i tornem al catàleg
  public tancarSessio(): void {
    this.autenticacio.tancarSessio();
    this.router.navigate(['/cataleg']);
  }
}