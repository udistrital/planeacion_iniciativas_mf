/**
 * Sustituto de @udistrital/planeacion-utilidades-module en las pruebas (tsconfig.spec.json): el módulo
 * real lo carga SystemJS en el root y no está en node_modules.
 */
export class ImplicitAutenticationService {
  getRoles(): Promise<string[]> {
    return Promise.resolve([]);
  }

  getDocumento(): Promise<string> {
    return Promise.resolve('');
  }
}
