import { Observable, of, throwError } from 'rxjs';
import Swal from 'sweetalert2';
import { IniciativaListado } from '../utils';
import { ListadoIniciativasComponent } from './listado-iniciativas.component';

describe('ListadoIniciativasComponent', () => {
  async function listar(respuesta: Observable<IniciativaListado[]>): Promise<ListadoIniciativasComponent> {
    const servicio: any = { iniciativas: () => respuesta };
    const autenticacion: any = { getRoles: () => Promise.resolve([]) };
    const componente = new ListadoIniciativasComponent(servicio, autenticacion, {} as any, {} as any, {} as any);
    await componente.ngOnInit();
    return componente;
  }

  it('sin iniciativas, dice que no hay registradas', async () => {
    const componente = await listar(of([]));

    expect(componente.mensajeSinFilas('')).toBe('No hay iniciativas registradas.');
  });

  it('si la consulta falla, dice que no se pudo consultar y no que no hay iniciativas', async () => {
    const aviso = spyOn(Swal, 'fire');

    const componente = await listar(throwError({ status: 502 }));

    expect(aviso).toHaveBeenCalledTimes(1);
    const mensaje = 'No se pudieron consultar las iniciativas. Recargue la página para intentar de nuevo.';
    expect(componente.mensajeSinFilas('')).toBe(mensaje);
    expect(componente.mensajeSinFilas('vías')).toBe(mensaje);
  });
});
