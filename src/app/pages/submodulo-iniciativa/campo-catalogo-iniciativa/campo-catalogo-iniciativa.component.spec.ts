import { SimpleChange } from '@angular/core';
import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTooltipModule } from '@angular/material/tooltip';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { Observable, of, Subject, throwError, timer } from 'rxjs';
import { mergeMap } from 'rxjs/operators';
import { IniciativaService } from '../../iniciativa.service';
import { ItemCatalogo, NodoDefinicion } from '../../utils';
import { CampoCatalogoIniciativaComponent, MAXIMO_SUGERENCIAS } from './campo-catalogo-iniciativa.component';

function nodo(clave: string, catalogo: string, extra: any = {}): NodoDefinicion {
  const dato = { clave, type: 'catalogo' as const, required: true, catalogo, ...extra };
  return { id: clave, nombre: clave, descripcion: '', dato, hijos: [] };
}

const MUNICIPIOS: ItemCatalogo[] = [
  { codigo: 'M1', nombre: 'Municipio uno', padre: 'D1' },
  { codigo: 'M2', nombre: 'Municipio dos', padre: 'D1' },
  { codigo: 'M3', nombre: 'Municipio tres', padre: 'D2' },
];

describe('CampoCatalogoIniciativaComponent', () => {
  let fixture: ComponentFixture<CampoCatalogoIniciativaComponent>;
  let items: ItemCatalogo[] = [];
  let consultar: () => Observable<ItemCatalogo[]>;
  let catalogoCargado$: Subject<string>;

  beforeEach(async () => {
    consultar = () => of(items);
    catalogoCargado$ = new Subject<string>();
    await TestBed.configureTestingModule({
      declarations: [CampoCatalogoIniciativaComponent],
      imports: [ReactiveFormsModule, MatAutocompleteModule, MatInputModule, MatIconModule, MatTooltipModule, NoopAnimationsModule],
      providers: [{ provide: IniciativaService, useValue: { catalogo: () => consultar(), catalogoCargado$ } }],
    }).compileComponents();
  });

  function montar(definicion: NodoDefinicion, valores: Partial<CampoCatalogoIniciativaComponent> = {}): CampoCatalogoIniciativaComponent {
    fixture = TestBed.createComponent(CampoCatalogoIniciativaComponent);
    Object.assign(fixture.componentInstance, { nodo: definicion, ...valores });
    fixture.detectChanges();
    return fixture.componentInstance;
  }

  /** Clic en el campo, como quien abre un select. */
  function abrirLista(): void {
    (fixture.nativeElement.querySelector('input') as HTMLInputElement).click();
    fixture.detectChanges();
    tick();
    fixture.detectChanges();
  }

  /** Opciones de la lista abierta. Material la abre como popover junto al campo, fuera del OverlayContainer. */
  const opciones = () =>
    Array.from(document.querySelectorAll('.mat-mdc-autocomplete-panel mat-option')).map((o) =>
      o.textContent.replace(/\s+/g, ' ').trim(),
    );

  /** Escribe en el campo, como quien filtra la lista. */
  function escribir(texto: string): void {
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    input.value = texto;
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    tick();
    fixture.detectChanges();
  }

  const METAS: ItemCatalogo[] = [
    { codigo: '6166a1', nombre: 'Meta 1', padre: 'L1', descripcion: 'Mantener la acreditación institucional' },
    { codigo: '6166a2', nombre: 'Meta 2', padre: 'L1' },
  ];

  it('al hacer clic despliega todas las opciones, sin escribir; si el código es el nombre, muestra solo el nombre', fakeAsync(() => {
    items = [{ codigo: 'Adecuación', nombre: 'Adecuación' }, { codigo: '01', nombre: 'Agricultura' }];
    montar(nodo('proceso', 'procesos'));

    abrirLista();

    expect(opciones()).toEqual(['Adecuación', '01 - Agricultura']);
    expect((fixture.nativeElement.querySelector('input') as HTMLInputElement).placeholder).toBe('Seleccione o escriba para buscar');
  }));

  it('al cambiar el padre limpia el valor y la lista ya muestra los hijos del nuevo padre', fakeAsync(() => {
    items = MUNICIPIOS;
    const componente = montar(nodo('municipio', 'municipios', { depende_de: 'departamento' }), { valor: 'M1', padre: 'D1' });
    const emitidos: (string | null)[] = [];
    componente.valorChange.subscribe((valor) => emitidos.push(valor));

    componente.padre = 'D2';
    componente.ngOnChanges({ padre: new SimpleChange('D1', 'D2', false) });
    tick();
    abrirLista();

    expect(emitidos).toEqual([null]);
    expect(opciones()).toEqual(['M3 - Municipio tres']);
  }));

  it('sin el padre elegido, la lista lo explica en lugar de quedar vacía', fakeAsync(() => {
    items = MUNICIPIOS;
    montar(nodo('municipio', 'municipios', { depende_de: 'departamento' }), { padre: null });

    abrirLista();

    expect(opciones()).toEqual(['Primero seleccione el campo del que depende.']);
  }));

  it('con sin_codigo muestra solo el nombre, y la descripción va en la lista y bajo el campo al elegir', fakeAsync(() => {
    items = METAS;
    const componente = montar(nodo('meta_estrategica', 'metas_ped', { depende_de: 'lineamiento', sin_codigo: true }), { padre: 'L1' });

    abrirLista();
    expect(opciones()).toEqual(['Meta 1 Mantener la acreditación institucional', 'Meta 2']);

    // El autocompletado escribe el valor en el campo después de un ciclo (tick).
    componente.seleccionar(METAS[0]);
    tick();
    fixture.detectChanges();
    expect((fixture.nativeElement.querySelector('input') as HTMLInputElement).value).toBe('Meta 1');
    expect(fixture.nativeElement.querySelector('.detalle-elegido').textContent.trim()).toBe('Mantener la acreditación institucional');

    componente.seleccionar(METAS[1]);
    tick();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.detalle-elegido')).toBeNull();
  }));

  it('al escribir busca también en la descripción, y con sin_codigo no en el código', fakeAsync(() => {
    items = METAS;
    montar(nodo('meta_estrategica', 'metas_ped', { depende_de: 'lineamiento', sin_codigo: true }), { padre: 'L1' });
    abrirLista();

    escribir('acreditacion');
    expect(opciones()).toEqual(['Meta 1 Mantener la acreditación institucional']);

    escribir('6166');
    expect(opciones()).toEqual(['No hay opciones que coincidan.']);
  }));

  it('al salir sin elegir vuelve a mostrar el valor, y al entrar de nuevo la lista sale completa', fakeAsync(() => {
    items = MUNICIPIOS;
    montar(nodo('municipio', 'municipios'), { valor: 'M1' });
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    const todas = ['M1 - Municipio uno', 'M2 - Municipio dos', 'M3 - Municipio tres'];
    tick();

    // Se vuelve a entrar con un clic o con el teclado (Tab).
    const entrarConTab = () => {
      input.focus();
      fixture.detectChanges();
      tick();
      fixture.detectChanges();
    };
    for (const entrar of [abrirLista, entrarConTab]) {
      abrirLista();
      escribir('dos');
      expect(opciones()).toEqual(['M2 - Municipio dos']);

      input.blur();
      document.body.click();
      fixture.detectChanges();
      tick();
      expect(opciones()).toEqual([]);
      expect(input.value).toBe('M1 - Municipio uno');

      entrar();
      expect(opciones()).toEqual(todas);

      input.blur();
      document.body.click();
      fixture.detectChanges();
      tick();
    }
  }));

  it('la flecha abre la lista y deja el foco en el campo, en el formulario y en la celda de una tabla', fakeAsync(() => {
    items = MUNICIPIOS;
    for (const enCelda of [false, true]) {
      montar(nodo('municipio', 'municipios'), { enCelda });
      const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;

      (fixture.nativeElement.querySelector('mat-icon') as HTMLElement).click();
      fixture.detectChanges();
      tick();
      fixture.detectChanges();

      expect(opciones().length).toBe(3);
      expect(document.activeElement).toBe(input);
      fixture.destroy();
    }
  }));

  it('al hacer clic selecciona el valor elegido, para reemplazarlo al escribir; el texto que se busca no', fakeAsync(() => {
    items = MUNICIPIOS;
    montar(nodo('municipio', 'municipios'), { valor: 'M1' });
    tick();
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    const seleccionado = () => input.value.slice(input.selectionStart || 0, input.selectionEnd || 0);

    abrirLista();
    expect(seleccionado()).toBe('M1 - Municipio uno');

    escribir('dos');
    abrirLista();
    expect(seleccionado()).toBe('');
    expect(opciones()).toEqual(['M2 - Municipio dos']);
  }));

  it('si el catálogo no carga lo dice, conserva el valor y al presionar el aviso lo vuelve a pedir', fakeAsync(() => {
    items = MUNICIPIOS;
    for (const enCelda of [false, true]) {
      consultar = () => throwError({ status: 502 });
      const componente = montar(nodo('municipio', 'municipios'), { enCelda, valor: 'M1' });
      componente.ngOnChanges({ valor: new SimpleChange(null, 'M1', true) });
      tick();
      const elemento: HTMLElement = fixture.nativeElement;
      const input = elemento.querySelector('input') as HTMLInputElement;

      expect(elemento.querySelector('.aviso-carga').textContent).toContain(
        enCelda ? 'M1 - No se pudo cargar' : 'M1 - No se pudo cargar la lista, intente de nuevo',
      );
      expect(getComputedStyle(input).display).toBe('none');
      expect(elemento.textContent).not.toContain('Cargando');
      expect(componente.valor).toBe('M1');

      consultar = () => of(items);
      (elemento.querySelector('.aviso-carga') as HTMLElement).click();
      fixture.detectChanges();
      tick();
      expect(elemento.querySelector('.aviso-carga')).toBeNull();
      expect(getComputedStyle(input).display).not.toBe('none');
      expect(input.value).toBe(enCelda ? 'Municipio uno' : 'M1 - Municipio uno');
      abrirLista();
      expect(opciones().length).toBe(3);
      fixture.destroy();
    }
  }));

  it('al reintentar no despliega la lista, y si estaba desplegada cuando el catálogo falla, la cierra', fakeAsync(() => {
    consultar = () => timer(10).pipe(mergeMap(() => throwError({ status: 502 })));
    const responder = () => {
      tick(10);
      fixture.detectChanges();
      tick();
      fixture.detectChanges();
    };
    montar(nodo('municipio', 'municipios'));
    abrirLista();
    responder();
    expect(opciones()).toEqual([]);

    (fixture.nativeElement.querySelector('.aviso-carga') as HTMLElement).click();
    fixture.detectChanges();
    responder();
    expect(opciones()).toEqual([]);
    expect(fixture.nativeElement.querySelector('.aviso-carga')).not.toBeNull();
  }));

  it('si no cargó y otro campo carga el mismo catálogo, también lo toma', () => {
    items = MUNICIPIOS;
    consultar = () => throwError({ status: 502 });
    const componente = montar(nodo('municipio', 'municipios'));
    consultar = () => of(items);

    catalogoCargado$.next('departamentos');
    expect(componente.errorDeCarga).toBe(true);

    catalogoCargado$.next('municipios');
    expect(componente.errorDeCarga).toBe(false);
  });

  it('en catálogos grandes muestra las primeras opciones y avisa cuántas faltan', fakeAsync(() => {
    items = Array.from({ length: MAXIMO_SUGERENCIAS + 5 }, (_, i) => ({ codigo: `C${i}`, nombre: `Producto ${i}` }));
    montar(nodo('producto', 'productos'));

    abrirLista();

    const lista = opciones();
    expect(lista.length).toBe(MAXIMO_SUGERENCIAS + 1);
    expect(lista[lista.length - 1]).toBe('Hay 5 opciones más: escriba para filtrar.');
  }));
  it('al hacer scroll cierra la lista solo si el campo dejó de verse (p. ej. bajo algo fijo)', fakeAsync(() => {
    items = MUNICIPIOS;
    const componente = montar(nodo('municipio', 'municipios'));
    abrirLista();
    expect(opciones().length).toBe(3);

    // El campo se ve: la lista sigue abierta.
    componente.cerrarSiNoSeVe();
    fixture.detectChanges();
    expect(opciones().length).toBe(3);

    // Algo fijo lo tapa (como la barra de OAS al bajar): la lista se cierra.
    const caja = (fixture.nativeElement as HTMLElement).getBoundingClientRect();
    const tapa = document.createElement('div');
    Object.assign(tapa.style, {
      position: 'fixed', zIndex: '99999', background: '#fff',
      left: `${caja.left}px`, top: `${caja.top}px`, width: `${caja.width}px`, height: `${caja.height}px`,
    });
    document.body.appendChild(tapa);
    try {
      componente.cerrarSiNoSeVe();
      fixture.detectChanges();
      tick();
      expect(opciones()).toEqual([]);
    } finally {
      tapa.remove();
    }
  }));
});
