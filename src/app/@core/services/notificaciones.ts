import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { environment } from 'src/environments/environment';
import { RequestManager } from './requestManager';

@Injectable({
  providedIn: 'root',
})
export class Notificaciones {
  readonly NOTIFICACION = {
    CODIGO_SISGPLAN: 'PL_SISGPLAN',
    CODIGO_NOTIFICACION_INFORMATIVA: 'NI',
  };

  readonly CORREO = {
    CORREO_BASE: 'notificacion_sisgplan@udistrital.edu.co',
    INICIO_PLANTILLA: 'SISGPLAN_PLANTILLA',
  };

  constructor(private request: RequestManager) {}

  // Función genérica para hacer solicitudes HTTP GET
  private async fetchData(url: string, endpoint: string): Promise<any> {
    try {
      return await firstValueFrom(this.request.get(url, endpoint));
    } catch (error: any) {
      throw new Error(`Error al obtener datos de ${url}${endpoint}: ${error.message}`);
    }
  }

  // Obtener id sistema por código de abreviación
  async getIdSistema(codigo: string) {
    const sistema = await this.fetchData(environment.PARAMETROS_SERVICE, `area_tipo?query=CodigoAbreviacion:${codigo}`);
    return sistema.Data[0].Id;
  }

  // Obtener tipo de notificación por código de abreviación (NI = Notificación informativa)
  async getIdTipoNotificacion(codigo: string) {
    const tipoNotificacion = await this.fetchData(environment.NOTIFICACIONES_CRUD, `tipo_notificacion?query=codigo_abreviacion:${codigo}`);
    return tipoNotificacion.Data[0]._id;
  }

  // Publicar notificación
  async publicarNotificaciones(data: any): Promise<any[]> {
    const notificaciones = await firstValueFrom(this.request.post(environment.NOTIFICACIONES_CRUD, 'notificacion', data));
    return notificaciones.Data;
  }

  // Enviar correos
  async enviarCorreos(data: any): Promise<any[]> {
    const notificaciones = await firstValueFrom(this.request.post(environment.NOTIFICACION_MID, 'email/enviar_templated_email/', data));
    return notificaciones.Data;
  }
}
