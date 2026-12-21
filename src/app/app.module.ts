import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { OverlayContainer, OverlayModule } from '@angular/cdk/overlay';
import { TextFieldModule } from '@angular/cdk/text-field';
import { MAT_AUTOCOMPLETE_DEFAULT_OPTIONS, MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDialogModule } from '@angular/material/dialog';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorIntl, MatPaginatorModule } from '@angular/material/paginator';
import { MAT_SELECT_CONFIG, MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';

import { ContenedorOverlay } from './@core/services/contenedorOverlay';
import { TranslationPaginator } from './@core/services/translationPaginator';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { EmptyRouteComponent } from './empty-route/empty-route.component';
import { ListadoIniciativasComponent } from './pages/listado-iniciativas/listado-iniciativas.component';
import { SeleccionarUnidadDialogoComponent } from './pages/listado-iniciativas/seleccionar-unidad-dialogo/seleccionar-unidad-dialogo.component';
import { ArbolCatalogoIniciativaComponent } from './pages/submodulo-iniciativa/arbol-catalogo-iniciativa/arbol-catalogo-iniciativa.component';
import { CampoCatalogoIniciativaComponent } from './pages/submodulo-iniciativa/campo-catalogo-iniciativa/campo-catalogo-iniciativa.component';
import { CampoDocumentoIniciativaComponent } from './pages/submodulo-iniciativa/campo-documento-iniciativa/campo-documento-iniciativa.component';
import { CampoMatrizIniciativaComponent } from './pages/submodulo-iniciativa/campo-matriz-iniciativa/campo-matriz-iniciativa.component';
import { CamposIniciativaComponent } from './pages/submodulo-iniciativa/campos-iniciativa/campos-iniciativa.component';
import { CasillasCatalogoIniciativaComponent } from './pages/submodulo-iniciativa/casillas-catalogo-iniciativa/casillas-catalogo-iniciativa.component';
import { CeldaIniciativaComponent } from './pages/submodulo-iniciativa/celda-iniciativa/celda-iniciativa.component';
import { GrupoRepetibleIniciativaComponent } from './pages/submodulo-iniciativa/grupo-repetible-iniciativa/grupo-repetible-iniciativa.component';
import { MenuSubmodulosIniciativaComponent } from './pages/submodulo-iniciativa/menu-submodulos-iniciativa/menu-submodulos-iniciativa.component';
import { ObservacionesSubmoduloIniciativaComponent } from './pages/submodulo-iniciativa/observaciones-submodulo-iniciativa/observaciones-submodulo-iniciativa.component';
import { SubmoduloIniciativaComponent } from './pages/submodulo-iniciativa/submodulo-iniciativa.component';
import { TablaDesgloseIniciativaComponent } from './pages/submodulo-iniciativa/tabla-desglose-iniciativa/tabla-desglose-iniciativa.component';
import { TablaDocumentosIniciativaComponent } from './pages/submodulo-iniciativa/tabla-documentos-iniciativa/tabla-documentos-iniciativa.component';
import { TablaJerarquicaIniciativaComponent } from './pages/submodulo-iniciativa/tabla-jerarquica-iniciativa/tabla-jerarquica-iniciativa.component';
import { TablaSubfilasIniciativaComponent } from './pages/submodulo-iniciativa/tabla-subfilas-iniciativa/tabla-subfilas-iniciativa.component';
import { TablaTraidaIniciativaComponent } from './pages/submodulo-iniciativa/tabla-traida-iniciativa/tabla-traida-iniciativa.component';
import { VisorDocumentoIniciativaComponent } from './pages/submodulo-iniciativa/visor-documento-iniciativa/visor-documento-iniciativa.component';
import { RechazoIniciativaDialogoComponent } from './pages/vista-iniciativa/rechazo-iniciativa-dialogo/rechazo-iniciativa-dialogo.component';
import { VistaIniciativaComponent } from './pages/vista-iniciativa/vista-iniciativa.component';

@NgModule({
  declarations: [
    AppComponent,
    EmptyRouteComponent,
    ListadoIniciativasComponent,
    SeleccionarUnidadDialogoComponent,
    VistaIniciativaComponent,
    RechazoIniciativaDialogoComponent,
    SubmoduloIniciativaComponent,
    MenuSubmodulosIniciativaComponent,
    ObservacionesSubmoduloIniciativaComponent,
    CamposIniciativaComponent,
    CampoCatalogoIniciativaComponent,
    CasillasCatalogoIniciativaComponent,
    ArbolCatalogoIniciativaComponent,
    CampoMatrizIniciativaComponent,
    CampoDocumentoIniciativaComponent,
    VisorDocumentoIniciativaComponent,
    CeldaIniciativaComponent,
    GrupoRepetibleIniciativaComponent,
    TablaJerarquicaIniciativaComponent,
    TablaDesgloseIniciativaComponent,
    TablaSubfilasIniciativaComponent,
    TablaTraidaIniciativaComponent,
    TablaDocumentosIniciativaComponent,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    OverlayModule,
    TextFieldModule,
    MatAutocompleteModule,
    MatButtonModule,
    MatButtonToggleModule,
    MatCardModule,
    MatCheckboxModule,
    MatDialogModule,
    MatExpansionModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatPaginatorModule,
    MatSelectModule,
    MatTableModule,
    MatTooltipModule,
  ],
  providers: [
    { provide: MatPaginatorIntl, useClass: TranslationPaginator },
    { provide: OverlayContainer, useExisting: ContenedorOverlay },
    // La opción elegida se distingue por su color, sin el chulo que agrega Material
    { provide: MAT_SELECT_CONFIG, useValue: { hideSingleSelectionIndicator: true } },
    { provide: MAT_AUTOCOMPLETE_DEFAULT_OPTIONS, useValue: { autoActiveFirstOption: false, hideSingleSelectionIndicator: true } },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
