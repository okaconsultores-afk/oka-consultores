/* ==========================================================
   Oka Consultores · cubo interactivo
   El cubo gira solo sobre sus ejes principales (X, Y, Z):
   - Investigación (cara del espiral): gira sobre Y, el espiral pasa a la derecha.
   - Consultoría educativa (cara del triángulo): gira sobre Y en sentido contrario.
   - Tejamos ideas (cara superior): gira sobre Z, la cara superior pasa a la derecha.
   ========================================================== */
(function () {
  'use strict';

  const escenario = document.getElementById('escenario');
  const cubo = document.getElementById('cubo');
  const caraOculta = document.getElementById('cara-oculta');
  if (!escenario || !cubo) return;

  const reducido = window.matchMedia('(prefers-reduced-motion: reduce)');
  const conHover = window.matchMedia('(hover: hover) and (pointer: fine)');

  // Giro de cada estado y orientación del texto en la cara que aparece
  const ESTADOS = {
    reposo:        { giro: 'none' },
    investigacion: { giro: 'rotateY(90deg)',  plantilla: 'tpl-investigacion', clase: 'texto-investigacion', texto: 'none' },
    educativa:     { giro: 'rotateY(-90deg)' },
    ideas:         { giro: 'rotateZ(90deg)',  plantilla: 'tpl-ideas', clase: 'texto-ideas', texto: 'rotate(180deg)' }
  };

  let estado = 'reposo';
  let ocupado = false;
  let pendiente = null;
  let temporizadorEntrada = 0;
  let temporizadorSalida = 0;
  let interactuo = false;
  let ultimoPuntero = 'mouse';
  document.addEventListener('pointerdown', (e) => { ultimoPuntero = e.pointerType; }, true);

  const esperarGiro = () => new Promise((resolver) => {
    const duracion = reducido.matches ? 0 : parseFloat(getComputedStyle(cubo).transitionDuration) * 1000;
    if (!duracion) { resolver(); return; }
    let hecho = false;
    const fin = (e) => {
      if (e && e.target !== cubo) return;
      if (hecho) return;
      hecho = true;
      cubo.removeEventListener('transitionend', fin);
      resolver();
    };
    cubo.addEventListener('transitionend', fin);
    setTimeout(fin, duracion + 120);
  });

  function prepararCaraOculta(nombre) {
    const cfg = ESTADOS[nombre];
    if (!cfg.plantilla) return;
    const tpl = document.getElementById(cfg.plantilla);
    caraOculta.className = 'cara cara-izq cara-texto ' + cfg.clase;
    caraOculta.innerHTML = '';
    const contenido = document.createElement('div');
    contenido.className = 'cara-contenido';
    contenido.style.transform = cfg.texto;
    contenido.appendChild(tpl.content.cloneNode(true));
    caraOculta.appendChild(contenido);
  }

  function mostrarPanel(nombre) {
    document.querySelectorAll('.panel').forEach((p) => {
      const activo = p.dataset.panel === nombre;
      if (activo) {
        p.hidden = false;
        requestAnimationFrame(() => requestAnimationFrame(() => p.classList.add('visible')));
      } else {
        p.classList.remove('visible');
        p.hidden = true;
      }
    });
    document.querySelectorAll('.chip').forEach((c) => {
      c.setAttribute('aria-pressed', String(c.dataset.ir === nombre));
    });
    // Los enlaces de la cara superior solo son navegables cuando está visible
    caraOculta.querySelectorAll('a').forEach((a) => { a.tabIndex = nombre === 'ideas' ? 0 : -1; });
    caraOculta.setAttribute('aria-hidden', String(nombre !== 'ideas'));
  }

  async function girarA(nombre) {
    escenario.dataset.estado = nombre === 'reposo' ? 'girando' : nombre;
    cubo.style.transform = ESTADOS[nombre].giro;
    await esperarGiro();
    escenario.dataset.estado = nombre;
  }

  async function ir(nombre) {
    if (!ESTADOS[nombre]) return;
    interactuo = true;
    if (ocupado) { pendiente = nombre; return; }
    if (nombre === estado) return;
    ocupado = true;

    // Para pasar de una cara a otra se vuelve primero al reposo: así cada giro es sobre un solo eje
    if (estado !== 'reposo') {
      mostrarPanel(null);
      await girarA('reposo');
      estado = 'reposo';
    }
    if (nombre !== 'reposo') {
      prepararCaraOculta(nombre);
      await girarA(nombre);
      estado = nombre;
      mostrarPanel(nombre);
    } else {
      mostrarPanel(null);
    }

    ocupado = false;
    if (pendiente && pendiente !== estado) {
      const siguiente = pendiente; pendiente = null; ir(siguiente);
    } else {
      pendiente = null;
    }
  }

  /* ---------- Ratón: girar al ubicar el cursor sobre una cara ---------- */
  document.querySelectorAll('.cara-patron').forEach((cara) => {
    cara.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse' || estado !== 'reposo' || ocupado) return;
      clearTimeout(temporizadorEntrada);
      temporizadorEntrada = setTimeout(() => ir(cara.dataset.ir), 140);
    });
    cara.addEventListener('pointerleave', () => clearTimeout(temporizadorEntrada));
    // Toque o clic (y teclado): mismo giro
    cara.addEventListener('click', () => {
      clearTimeout(temporizadorEntrada);
      if (estado === 'reposo') ir(cara.dataset.ir);
      else if (ultimoPuntero !== 'mouse' && !ocupado) ir('reposo');
    });
  });

  // Al sacar el cursor del escenario (cubo + menú), el cubo vuelve a su posición
  escenario.addEventListener('pointerleave', (e) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(temporizadorEntrada);
    clearTimeout(temporizadorSalida);
    temporizadorSalida = setTimeout(() => ir('reposo'), 650);
  });
  escenario.addEventListener('pointerenter', () => clearTimeout(temporizadorSalida));

  // En pantallas táctiles, tocar fuera del escenario lo devuelve al reposo
  document.addEventListener('click', (e) => {
    if (estado === 'reposo') return;
    if (e.target.closest('.escenario, .controles')) return;
    ir('reposo');
  });

  /* ---------- Botones bajo el cubo ---------- */
  document.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      clearTimeout(temporizadorSalida);
      ir(estado === chip.dataset.ir ? 'reposo' : chip.dataset.ir);
    });
  });

  /* ---------- Teclado ---------- */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && estado !== 'reposo') ir('reposo');
  });

  // Al elegir un enlace del menú, el cubo vuelve a su posición
  escenario.addEventListener('click', (e) => {
    if (e.target.closest('.panel a, .cara-lista a')) setTimeout(() => ir('reposo'), 300);
  });

  /* ---------- Pista inicial: un pequeño amago de giro ---------- */
  function amago() {
    if (interactuo || reducido.matches || estado !== 'reposo' || ocupado) return;
    cubo.style.transition = 'transform 700ms cubic-bezier(.45,.05,.35,1)';
    cubo.style.transform = 'rotateY(16deg)';
    setTimeout(() => {
      if (estado === 'reposo' && !ocupado) cubo.style.transform = 'none';
      setTimeout(() => { cubo.style.transition = ''; }, 720);
    }, 720);
  }
  setTimeout(amago, 2200);

  /* ---------- Menú superior: resaltar la sección visible ---------- */
  const enlaces = Array.from(document.querySelectorAll('.menu a'));
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entradas) => {
      entradas.forEach((en) => {
        if (!en.isIntersecting) return;
        enlaces.forEach((a) => a.classList.toggle('activo', a.getAttribute('href') === '#' + en.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach((s) => obs.observe(s));
  }

  // Exponer para pruebas
  window.okaCubo = { ir, get estado() { return estado; } };
  void conHover;
})();
