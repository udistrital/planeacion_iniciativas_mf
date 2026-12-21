export const environment = {
  production: false,
  PLANES_MID: 'https://autenticacion.portaloas.udistrital.edu.co/apioas/planeacion_mid/v1/',
  // PLANES_MID: 'http://localhost:8081/v1/',
  OIKOS_SERVICE: 'https://autenticacion.portaloas.udistrital.edu.co/apioas/oikos_crud_api/v2/',
  PARAMETROS_SERVICE: 'https://autenticacion.portaloas.udistrital.edu.co/apioas/parametros/v1/',
  GESTOR_DOCUMENTAL_MID: 'https://autenticacion.portaloas.udistrital.edu.co/apioas/gestor_documental_mid/v1/',

  // Notificaciones
  NOTIFICACION_MID: 'https://autenticacion.portaloas.udistrital.edu.co/apioas/notificacion_mid/v1/',
  NOTIFICACION_MID_WS: 'wss://pruebasapi.intranetoas.udistrital.edu.co:8527/v1/ws',
  NOTIFICACIONES_CRUD: 'https://autenticacion.portaloas.udistrital.edu.co/apioas/notificaciones_crud/',
  // true: los correos y la notificación en el sistema van a los destinatarios reales. false: no sale correo y la notificación en el sistema va solo a quien hizo el cambio.
  NOTIFICACIONES_HABILITADAS: false,
  // Correo de pruebas: si tiene una dirección, los correos van solo a ella y la notificación en el sistema solo a quien hizo el cambio, aunque NOTIFICACIONES_HABILITADAS sea true.
  CORREO_PRUEBAS: 'iniciativas_sisgplan@yopmail.com',
};
