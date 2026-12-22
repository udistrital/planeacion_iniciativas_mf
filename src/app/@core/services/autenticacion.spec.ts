import { fakeAsync, tick } from '@angular/core/testing';
import { ImplicitAutenticationService } from '@udistrital/planeacion-utilidades-module';
import { AutenticacionService } from './autenticacion';

describe('AutenticacionService', () => {
  const usuario = localStorage.getItem('user');

  beforeEach(() => localStorage.removeItem('user'));

  afterAll(() => {
    localStorage.removeItem('user');
    if (usuario) {
      localStorage.setItem('user', usuario);
    }
  });

  it('espera a que core-mf deje la sesión antes de leer al usuario', fakeAsync(() => {
    spyOn(ImplicitAutenticationService.prototype, 'getDocumento').and.resolveTo('1020');
    let documento = '';
    new AutenticacionService().getDocumento().then((valor) => (documento = valor));
    tick(1000);
    expect(documento).toBe('');

    localStorage.setItem('user', 'e30=');
    tick(300);
    expect(documento).toBe('1020');
  }));
});
