import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Videojocs } from '../../services/videojocs.service';
import { Element } from '../../models/element.model';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

@Component({
  imports: [RouterLink],
  selector: 'app-detall-videojoc',
  styleUrl: './detall-videojoc.component.scss',
  templateUrl: './detall-videojoc.component.html',
})

export class DetallVideojoc implements OnInit {

  private route = inject(ActivatedRoute);
  private videojocsService = inject(Videojocs);

  public id = this.route.snapshot.paramMap.get('id');
  public videojoc = signal<Element | null>(null);
  public missatgeError = signal('');

  public pestanyaActiva = toSignal( // eac4 2.4)
    this.route.queryParamMap.pipe(map(params => params.get('tab') ?? 'detall')),
    { initialValue: 'detall' }

    /**
     * queryParamMap            permet llegir els paràmetres de consulta de l'url
     * params.get('tab')        recupera la pestanya seleccionada
     * ?? 'detall'              estableix la pestanya predeterminada
     * toSignal()               converteix l'Observable en un signal reactiu
     */
  );

  ngOnInit(): void {
    if (this.id !== null) {
      this.videojocsService.obtenirVideojocPerId(this.id).subscribe({
        next: videojoc => {
          console.log('Videojoc rebut:', videojoc);
          this.videojoc.set(videojoc);
          console.log('Valor del signal:', this.videojoc());
        },
        error: () => {
          console.error('Error rebut:', );
          this.missatgeError.set('No s’ha pogut recuperar el videojoc.');
          console.log('Valor del signal error:', this.missatgeError());
        }
      });
    }
  }
}
