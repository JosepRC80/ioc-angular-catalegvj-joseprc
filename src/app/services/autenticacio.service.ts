import { Service, signal } from '@angular/core';

@Service()
export class Autenticacio {

  // Credencials simulades
  private readonly usuariValid = 'admin';
  private readonly contrasenyaValida = 'admin123';

  // Estat intern de l'autenticació
  private readonly estatAutenticacio = signal(false);

  // Exposem l'estat en mode de només lectura
  public readonly autenticat = this.estatAutenticacio.asReadonly();

  // Comprovem les credencials introduïdes
  iniciarSessio(usuari: string, contrasenya: string): boolean {
    const credencialsCorrectes =
      usuari === this.usuariValid &&
      contrasenya === this.contrasenyaValida;

    this.estatAutenticacio.set(credencialsCorrectes);

    return credencialsCorrectes;
  }

  // Tanquem la sessió de l'usuari
  tancarSessio(): void {
    this.estatAutenticacio.set(false);
  }
}