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

  // Giro de cada estado (eje y ángulo) y orientación del texto en la cara que aparece
  const ESTADOS = {
    reposo:        { eje: null, angulo: 0 },
    investigacion: { eje: 'Y', angulo: 90,  plantilla: 'tpl-investigacion', clase: 'texto-investigacion', texto: 'none' },
    educativa:     { eje: 'Y', angulo: -90 },
    ideas:         { eje: 'Z', angulo: 90,  plantilla: 'tpl-ideas', clase: 'texto-ideas', texto: 'rotate(180deg)' }
  };

  let estado = 'reposo';          // estado al que va (o en el que está) el cubo
  let eje = null;                 // eje actual del giro
  let angulo = 0;                 // ángulo actual en grados
  let animacion = 0;              // id de requestAnimationFrame
  let temporizadorEntrada = 0;
  let temporizadorSalida = 0;
  let interactuo = false;
  let ultimoPuntero = 'mouse';
  document.addEventListener('pointerdown', (e) => { ultimoPuntero = e.pointerType; }, true);

  const ocupado = () => animacion !== 0;
  const pintar = () => { cubo.style.transform = eje && angulo ? `rotate${eje}(${angulo}deg)` : 'none'; };
  // Aceleración y frenado suaves, sin tirones
  const suavizar = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  /* Mueve el cubo hasta (ejeDestino, anguloDestino). Si hay que cambiar de eje,
     primero vuelve a cero por el eje actual y luego gira por el nuevo,
     en un solo movimiento continuo (sin detenerse en el reposo). */
  function animarA(ejeDestino, anguloDestino, alCruzarReposo) {
    cancelAnimationFrame(animacion);
    const tramos = [];
    if (eje && angulo !== 0 && eje !== ejeDestino) {
      tramos.push({ eje, desde: angulo, hasta: 0 });
      if (ejeDestino && anguloDestino) tramos.push({ eje: ejeDestino, desde: 0, hasta: anguloDestino, cruce: true });
    } else if (ejeDestino) {
      tramos.push({ eje: ejeDestino, desde: eje === ejeDestino ? angulo : 0, hasta: anguloDestino, cruce: !eje || angulo === 0 });
    } else if (eje) {
      tramos.push({ eje, desde: angulo, hasta: 0 });
    }
    const total = tramos.reduce((a, t) => a + Math.abs(t.hasta - t.desde), 0);
    if (!total) { if (alCruzarReposo) alCruzarReposo(); return Promise.resolve(); }

    const duracion = reducido.matches ? 0 : 320 + total * 4.6;   // 90° ≈ 0,73 s · 180° ≈ 1,15 s
    return new Promise((resolver) => {
      const inicio = performance.now();
      let cruzado = false;
      const paso = (ahora) => {
        const t = duracion ? Math.min(1, (ahora - inicio) / duracion) : 1;
        let recorrido = suavizar(t) * total;
        for (const tramo of tramos) {
          const largo = Math.abs(tramo.hasta - tramo.desde);
          if (recorrido <= largo || tramo === tramos[tramos.length - 1]) {
            if (tramo.cruce && !cruzado) { cruzado = true; if (alCruzarReposo) alCruzarReposo(); }
            eje = tramo.eje;
            angulo = tramo.desde + Math.sign(tramo.hasta - tramo.desde) * Math.min(recorrido, largo);
            break;
          }
          recorrido -= largo;
        }
        pintar();
        if (t < 1) { animacion = requestAnimationFrame(paso); }
        else {
          animacion = 0;
          if (!angulo) eje = null;
          if (!cruzado && alCruzarReposo && !eje) alCruzarReposo();
          resolver();
        }
      };
      animacion = requestAnimationFrame(paso);
    });
  }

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

  async function ir(nombre) {
    const cfg = ESTADOS[nombre];
    if (!cfg) return;
    if (nombre !== 'reposo') interactuo = true;
    if (nombre === estado) return;
    estado = nombre;
    mostrarPanel(null);
    escenario.dataset.estado = 'girando';
    // La cara oculta cambia de contenido justo cuando pasa por el reposo (no se ve)
    await animarA(cfg.eje, cfg.angulo, () => prepararCaraOculta(nombre));
    if (estado !== nombre) return;   // otro giro tomó el relevo
    escenario.dataset.estado = nombre;
    if (nombre !== 'reposo') mostrarPanel(nombre);
  }

  /* ---------- Ratón: girar al ubicar el cursor sobre una cara ---------- */
  document.querySelectorAll('.cara-patron').forEach((cara) => {
    cara.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse' || estado !== 'reposo') return;
      clearTimeout(temporizadorEntrada);
      temporizadorEntrada = setTimeout(() => ir(cara.dataset.ir), 140);
    });
    cara.addEventListener('pointerleave', () => clearTimeout(temporizadorEntrada));
    // Toque o clic (y teclado): mismo giro
    cara.addEventListener('click', () => {
      clearTimeout(temporizadorEntrada);
      if (estado === 'reposo') ir(cara.dataset.ir);
      else if (ultimoPuntero !== 'mouse') ir('reposo');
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

  /* ---------- Invitación sutil: un pequeño amago de giro, sin textos ---------- */
  async function amago() {
    if (interactuo || reducido.matches || estado !== 'reposo' || ocupado()) return;
    await animarA('Y', 14);
    if (estado === 'reposo' && !interactuo) await animarA(null, 0);
  }
  setTimeout(amago, 1800);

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
