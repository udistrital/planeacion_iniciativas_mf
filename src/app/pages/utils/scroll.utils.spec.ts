import { ScrollDispatcher } from '@angular/cdk/scrolling';
import { Component, Injector } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { contenedorConScroll, registrarContenedorConScroll, seVe } from './scroll.utils';

/** Pantalla vacía: da el injector de un componente, como el de la pantalla del submódulo. */
@Component({ template: '' })
class PantallaDePrueba {}

describe('scroll.utils', () => {
  let raiz: HTMLElement;

  beforeEach(() => TestBed.configureTestingModule({ imports: [PantallaDePrueba] }));

  function injectorDePantalla(): Injector {
    return TestBed.createComponent(PantallaDePrueba).componentRef.injector;
  }

  /** Como en SISGPLAN: un contenedor fijo con scroll (.main-container) y la pantalla dentro. */
  function armar(): { contenedor: HTMLElement; pantalla: HTMLElement } {
    raiz = document.createElement('div');
    raiz.innerHTML = `
      <div class="main-container" style="position: fixed; top: 100px; left: 100px; width: 300px; height: 200px; overflow: auto; z-index: 5000; background: #fff">
        <div class="tarjeta"><div class="pantalla" style="height: 1000px"></div></div>
      </div>`;
    document.body.appendChild(raiz);
    return { contenedor: raiz.querySelector('.main-container'), pantalla: raiz.querySelector('.pantalla') };
  }

  afterEach(() => raiz && raiz.remove());

  it('encuentra el contenedor que se desplaza, aunque haya elementos en medio', () => {
    const { contenedor, pantalla } = armar();

    expect(contenedorConScroll(pantalla)).toBe(contenedor);
    expect(contenedorConScroll(document.body)).toBeNull();
  });

  it('registra el contenedor en el ScrollDispatcher una sola vez y lo quita al salir', () => {
    const { contenedor, pantalla } = armar();
    const despachador = TestBed.inject(ScrollDispatcher);
    const injector = injectorDePantalla();
    const registrados = () =>
      Array.from(despachador.scrollContainers.keys()).filter((d) => d.getElementRef().nativeElement === contenedor).length;

    const quitar = registrarContenedorConScroll(pantalla, injector);
    const quitarOtraVez = registrarContenedorConScroll(pantalla, injector);
    expect(registrados()).toBe(1);
    expect(despachador.getAncestorScrollContainers(pantalla).length).toBe(1);

    quitarOtraVez();
    expect(registrados()).toBe(1);
    quitar();
    expect(registrados()).toBe(0);
  });

  it('avisa al ScrollDispatcher cuando el contenedor se desplaza, para que las listas sigan a su campo', () => {
    const { contenedor, pantalla } = armar();
    const despachador = TestBed.inject(ScrollDispatcher);
    const avisos: HTMLElement[] = [];
    const suscripcion = despachador.scrolled(0).subscribe((desplazable) => desplazable && avisos.push(desplazable.getElementRef().nativeElement));
    const quitar = registrarContenedorConScroll(pantalla, injectorDePantalla());

    contenedor.dispatchEvent(new Event('scroll'));
    expect(avisos).toEqual([contenedor]);

    quitar();
    contenedor.dispatchEvent(new Event('scroll'));
    expect(avisos.length).toBe(1);
    suscripcion.unsubscribe();
  });

  it('un elemento no se ve si algo lo tapa o si quedó fuera del área visible', () => {
    const { contenedor, pantalla } = armar();
    const campo = document.createElement('div');
    campo.style.height = '30px';
    pantalla.appendChild(campo);
    expect(seVe(campo)).toBeTrue();

    const tapa = document.createElement('div');
    Object.assign(tapa.style, { position: 'fixed', top: '100px', left: '100px', width: '300px', height: '40px', zIndex: '6000', background: '#fff' });
    raiz.appendChild(tapa);
    expect(seVe(campo)).toBeFalse();
    tapa.remove();

    contenedor.scrollTop = 500;
    expect(seVe(campo)).toBeFalse();
  });
});
