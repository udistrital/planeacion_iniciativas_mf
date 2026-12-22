# planeacion_iniciativas_mf

Microfrontend de Iniciativas para proyectos de inversión del Sistema de Planeación (SISGPLAN): listado, vista general y formulario de cada submódulo, con sus observaciones, anexos y acciones de estado. Lo que cada usuario puede hacer lo decide `planeacion_mid` (`/v1/iniciativa-proyecto-inversion`).

La habilitación y la consulta de las fechas de formulación no van aquí: van en `planeacion_construccion_mf`.

## Especificaciones Técnicas

### Tecnologías Implementadas y Versiones

- [Angular 16.2](https://angular.io/) y Angular Material 16
- [single-spa-angular 9](https://single-spa.js.org/docs/ecosystem-angular/)
- [Node 16.20](https://nodejs.org/en)

### Rutas

`planeacion_root_mf` monta la aplicación (`@udistrital/planeacion-iniciativas-mf`) en `/iniciativas`.

| Ruta | Pantalla |
|---|---|
| `/iniciativas` | Listado |
| `/iniciativas/:id` | Vista general de la iniciativa |
| `/iniciativas/:id/submodulo/:clave` | Formulario de un submódulo |

La ruta es el mismo módulo de las notificaciones (`metadatos.modulo: 'iniciativas'`): la campana de `core-mf` navega a `/<módulo>` y deja la notificación en `localStorage.notificacion`; el listado la toma y abre la iniciativa.

### Organización

| Carpeta | Contenido |
|---|---|
| `src/app/pages/` | Las pantallas, con sus componentes hijos, y los servicios y utilidades del módulo |
| `src/app/@core/` | Modelos y servicios comunes: sesión, peticiones, gestor documental y notificaciones |
| `src/assets/styles/`, `src/styles.scss` | Tema y estilos comunes. Aplican solo dentro de `planeacion-iniciativas-mf` y de `.iniciativas-overlay` (listas y modales), porque en la página conviven los estilos de los microfrontends que se han abierto |
| `src/testing/` | Sustituto de `@udistrital/planeacion-utilidades-module` para las pruebas |

La sesión la abre `core-mf`; el usuario y sus roles se leen con `ImplicitAutenticationService`, de `@udistrital/planeacion-utilidades-module`, que carga el root. La pantalla los usa para mostrar (p. ej. las observaciones propias); el mid no los recibe: saca quién actúa del token de la sesión, que `RequestManager` manda en el encabezado `Authorization`.

### Variables de Entorno

En `src/environments/`: `environment.ts` (local), `environment.test.ts` y `environment.prod.ts`. Quedan dentro del build.

```shell
PLANES_MID: [planeacion_mid]
OIKOS_SERVICE: [Oikos: nombre de la unidad en las notificaciones]
PARAMETROS_SERVICE: [Parámetros: sistema de las notificaciones]
GESTOR_DOCUMENTAL_MID: [Gestor documental: ver y descargar los anexos]
NOTIFICACIONES_CRUD: [Notificaciones en el sistema]
NOTIFICACION_MID: [Correos, por el gateway]
NOTIFICACION_MID_WS: [WebSocket de notificaciones]
NOTIFICACIONES_HABILITADAS: [true: los correos y la notificación en el sistema van a los destinatarios reales; false: no sale correo y la notificación en el sistema va solo a quien hizo el cambio]
CORREO_PRUEBAS: [Con una dirección, los correos van solo a ella y la notificación en el sistema solo a quien hizo el cambio, aunque NOTIFICACIONES_HABILITADAS sea true]
```

Los destinatarios de las notificaciones los da `planeacion_mid` (`GET /iniciativas/:id/destinatarios`).

### Ejecución del Proyecto

```bash
npm install
npm start        # http://localhost:4208/main.js
```

Solo sirve el paquete: se ve dentro de `planeacion_root_mf`. Para usar el local en el root, con las herramientas de `import-map-overrides` del navegador:

1. En la consola del navegador, en la página del root: `localStorage.setItem('devtools', true)` y recargar. Aparece el botón `{…}` abajo a la derecha.
2. Apuntar `@udistrital/planeacion-iniciativas-mf` a `http://localhost:4208/main.js`.
3. Mientras el root desplegado no tenga la ruta `/iniciativas`, correr también el root (`npm start` en `planeacion_root_mf`) y apuntar `@udistrital/root-config` a `http://localhost:4200/udistrital-root-config.js`. El root local también carga el `root-config` desplegado, así que este paso aplica igual en `localhost:4200`.

Para usar el mid local, cambiar `PLANES_MID` en `environment.ts` por la línea comentada (`http://localhost:8081/v1/`).

### Compilación

```bash
npm run build:test   # environment.test.ts (rama release/*)
npm run build:prod   # environment.prod.ts (rama master)
```

### Ejecución Pruebas

```bash
npm test                                               # Karma + Jasmine (Chrome)
npx ng test --watch=false --browsers=ChromeHeadless    # una sola vez; con Edge, CHROME_BIN apuntando a msedge.exe
```

## Licencia

planeacion_iniciativas_mf is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version.

planeacion_iniciativas_mf is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU General Public License for more details.

You should have received a copy of the GNU General Public License along with planeacion_iniciativas_mf. If not, see https://www.gnu.org/licenses/.
