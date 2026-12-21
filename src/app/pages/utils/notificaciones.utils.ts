import { MODULO_NOTIFICACION, NOTIFICACIONES } from './constantes';
import { AccionIniciativa, DescripcionNotificacion } from './iniciativa.models';

/**
 * Clave de localStorage en la que la campana (core-mf) deja la notificación que se abre, antes de navegar
 * al módulo. Si el módulo ya está abierto, avisa con un evento del mismo nombre en window.
 */
export const NOTIFICACION_ABIERTA = 'notificacion';

/** Iniciativa de la notificación que se abrió en la campana, que deja de estar pendiente; null si no hay o es de otro módulo. */
export function tomarIniciativaNotificada(): string | null {
  let notificacion: any;
  try {
    notificacion = JSON.parse(localStorage.getItem(NOTIFICACION_ABIERTA) || 'null');
  } catch {
    return null;
  }
  const metadatos = notificacion && notificacion.metadatos;
  if (!metadatos || metadatos.modulo !== MODULO_NOTIFICACION) {
    return null;
  }
  localStorage.removeItem(NOTIFICACION_ABIERTA);
  return metadatos.iniciativa_id || null;
}

/** Un cambio de estado de una iniciativa, para notificarlo. */
export interface CambioDeEstado {
  iniciativaId: string;
  nombre: string;
  dependenciaId: string;
  /** Código del estado al que llegó. */
  estado: string;
  /** Acción que lo produjo; sin ella, fue el último veredicto de la OAP. */
  accion?: AccionIniciativa;
  /** Motivo del rechazo. */
  motivo?: string;
}

/** Notificación del cambio: la de su acción si tiene una propia, si no la del estado al que llegó; null si no se notifica. */
export function notificacionDe(cambio: CambioDeEstado): DescripcionNotificacion | null {
  return (cambio.accion && NOTIFICACIONES[cambio.accion]) || NOTIFICACIONES[cambio.estado] || null;
}

/** Texto de la notificación del cambio en el sistema; null si no se notifica. */
export function mensajeDeNotificacion(cambio: CambioDeEstado, nombreUnidad: string): string | null {
  const notificacion = notificacionDe(cambio);
  if (!notificacion) {
    return null;
  }
  return notificacion.mensaje
    .replace('[INICIATIVA]', cambio.nombre)
    .replace('[UNIDAD]', nombreUnidad || 'la unidad')
    .replace('[MOTIVO]', (cambio.motivo || '').trim());
}

/**
 * Texto sin los caracteres que dañan el correo. notificacion_mid borra las barras invertidas de los
 * datos ya convertidos a JSON: con comillas rectas el correo no sale, y los demás que el JSON o Go
 * escriben con barra (&, <, >, saltos de línea, espacios duros, invisibles) llegan como «u0026» o «n».
 */
function textoDeCorreo(texto?: string): string {
  return (texto || '')
    .replace(/"/g, `'`)
    .replace(/&/g, 'y')
    .replace(/</g, '‹')
    .replace(/>/g, '›')
    .replace(/\\/g, '/')
    .replace(/\s+/g, ' ')
    .replace(/\p{C}/gu, '')
    .trim();
}

/** Datos con los que SES llena la plantilla de correo. */
export function datosDeCorreo(cambio: CambioDeEstado, nombreUnidad: string): { [campo: string]: string } {
  return {
    NOMBRE_INICIATIVA: textoDeCorreo(cambio.nombre),
    NOMBRE_UNIDAD: textoDeCorreo(nombreUnidad) || 'la unidad',
    MOTIVO: textoDeCorreo(cambio.motivo),
  };
}

/**
 * A quién va el correo. Con un correo de pruebas, solo a él, aunque las notificaciones estén
 * habilitadas. Sin él, a los destinatarios si están habilitadas; si no, a nadie.
 */
export function correosDestino(destinatarios: string[], correoPruebas: string, habilitadas: boolean): string[] {
  const pruebas = (correoPruebas || '').trim();
  if (pruebas) {
    return [pruebas];
  }
  return habilitadas ? destinatarios : [];
}

/**
 * A quién va la notificación en el sistema (por documento). Con un correo de pruebas, o sin las
 * notificaciones habilitadas, solo a quien hizo el cambio: queda como registro y no les llega a
 * otras personas. Habilitadas y sin correo de pruebas, a los destinatarios.
 */
export function documentosDestino(destinatarios: string[], actor: string, correoPruebas: string, habilitadas: boolean): string[] {
  if ((correoPruebas || '').trim() || !habilitadas) {
    const propio = (actor || '').trim();
    return propio ? [propio] : [];
  }
  return destinatarios;
}
