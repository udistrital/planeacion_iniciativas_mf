import { OverlayContainer } from '@angular/cdk/overlay';
import { Injectable } from '@angular/core';

/**
 * Contenedor de las listas flotantes y los modales de Material. Va fuera del elemento del microcliente,
 * así que lleva la clase con la que el tema y los estilos propios se aplican también en él.
 */
@Injectable({
  providedIn: 'root',
})
export class ContenedorOverlay extends OverlayContainer {
  protected override _createContainer(): void {
    super._createContainer();
    // super._createContainer() acaba de crearlo, así que aquí nunca es undefined.
    this._containerElement!.classList.add('iniciativas-overlay');
  }
}
