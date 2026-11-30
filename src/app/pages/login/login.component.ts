import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Autenticacio } from '../../services/autenticacio.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})

export class Login {

  private readonly autenticacio = inject(Autenticacio);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  public missatgeError = signal('');

  public formulariLogin = new FormGroup({
    usuari: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    contrasenya: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    })
  });

  public iniciarSessio(): void {

    // Comprovem que el formulari sigui vàlid
    if (this.formulariLogin.invalid) {
      return;
    }

    // Recuperem les credencials introduïdes
    const { usuari, contrasenya } = this.formulariLogin.getRawValue();

    // Comprovem les credencials amb el servei d'autenticació
    if (this.autenticacio.iniciarSessio(usuari, contrasenya)) {

      this.missatgeError.set('');

      // Recuperem la ruta que havia sol·licitat l'usuari
      const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') ?? '/cataleg';

      // Naveguem a la ruta sol·licitada
      this.router.navigateByUrl(returnUrl);

    } else {

      // Mostrem un missatge si les credencials són incorrectes
      this.missatgeError.set('Usuari o contrasenya incorrectes.');

    }
  }
}