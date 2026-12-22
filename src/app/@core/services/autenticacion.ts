import { Injectable } from '@angular/core';
import { firstValueFrom, timer } from 'rxjs';
import { filter, map, shareReplay, take } from 'rxjs/operators';
import { ImplicitAutenticationService } from '@udistrital/planeacion-utilidades-module';

/** Cada cuánto (ms) se revisa si core-mf ya dejó la sesión. */
const ESPERA_SESION = 300;

/**
 * Usuario de la sesión. El inicio de sesión lo hace core-mf, que deja al usuario en localStorage;
 * ImplicitAutenticationService (planeacion-utilidades-module) lo lee al construirse y falla si aún
 * no está. Por eso se construye cuando la sesión ya existe y, mientras tanto, se espera.
 */
@Injectable({
  providedIn: 'root',
})
export class AutenticacionService {
  private readonly sesion$ = timer(0, ESPERA_SESION).pipe(
    filter(() => !!localStorage.getItem('user')),
    take(1),
    map(() => new ImplicitAutenticationService()),
    shareReplay(1),
  );

  /** Todos los roles del usuario. */
  async getRoles(): Promise<string[]> {
    const sesion = await firstValueFrom(this.sesion$);
    return sesion.getRoles();
  }

  /** Documento de identidad del usuario. */
  async getDocumento(): Promise<string> {
    const sesion = await firstValueFrom(this.sesion$);
    return sesion.getDocumento();
  }
}
