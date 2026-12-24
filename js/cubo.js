/* ==========================================================
   Oka Consultores · cubo interactivo y mazo de cartas
   - El cubo gira solo sobre sus ejes principales (X, Y, Z).
   - Las caras con patrón responden siempre, en cualquier posición:
       · otra cara  → gira hacia esa cara
       · la misma cara (al dejar el cursor un momento) → vuelve al reposo
   - Cada subtítulo del menú saca una carta del mazo, a la derecha del cubo.
   ========================================================== */
(function () {
  'use strict';

  const DATOS = window.OKA_CONTENIDOS || {};
  const T = window.OKA_UI || {
    cartas: (n) => `${n} cartas`, incluyeEnlaces: 'Incluye enlaces', cambiarMenuAhora: (t) => `Cambiar menú. Ahora: ${t}`,
    y: ' y ', alianza: 'En alianza con', para: 'Para', verVideo: (t) => `Ver el video: ${t}`
  };
  const escenario = document.getElementById('escenario');
  const cubo = document.getElementById('cubo');
  const caraOculta = document.getElementById('cara-oculta');
  const zonaMazo = document.getElementById('mazo-zona');
  const mazo = document.getElementById('mazo');
  const contador = document.getElementById('mazo-contador');
  if (!escenario || !cubo) return;

  const reducido = window.matchMedia('(prefers-reduced-motion: reduce)');
  // Celular, tablet o PC angosto: la cara elegida se vuelve tapete y el cubo se guarda en la esquina
  const compacto = window.matchMedia('(max-width: 1099px)');
  const dock = document.getElementById('dock');
  const cuboVista = cubo.closest('.cubo-vista');
  const espera = (ms) => new Promise((r) => setTimeout(r, reducido.matches ? 0 : ms));

  /* ======================= GIRO DEL CUBO ======================= */
  const ESTADOS = {
    reposo:        { eje: null, angulo: 0 },
    investigacion: { eje: 'Y', angulo: 90,  plantilla: 'tpl-investigacion', clase: 'texto-investigacion', texto: 'none' },
    educativa:     { eje: 'Y', angulo: -90 },
    ideas:         { eje: 'Z', angulo: 90,  plantilla: 'tpl-ideas', clase: 'texto-ideas', texto: 'rotate(180deg)' }
  };

  let estado = 'reposo';
  let eje = null;
  let angulo = 0;
  let escala = 1;
  let animacion = 0;
  let interactuo = false;
  let finGiro = { x: -999, y: -999 };      // dónde estaba el cursor al terminar un giro
  let raton = { x: -999, y: -999 };

  const girando = () => animacion !== 0;
  const pintar = () => {
    const giro = eje && angulo ? ` rotate${eje}(${angulo.toFixed(3)}deg)` : '';
    cubo.style.transform = escala !== 1 ? `scale3d(${escala},${escala},${escala})${giro}` : (giro.trim() || 'none');
  };
  // Aceleración y frenado suaves (seno): el giro se ve de principio a fin
  const suavizar = (t) => -(Math.cos(Math.PI * t) - 1) / 2;

  /* Lleva el cubo a (ejeDestino, anguloDestino) en un solo movimiento continuo.
     Si cambia de eje, pasa por el reposo sin detenerse. */
  function animarA(ejeDestino, anguloDestino, alCruzarReposo) {
    cancelAnimationFrame(animacion);
    animacion = 0;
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

    const duracion = reducido.matches ? 0 : (700 + total * 10) * (compacto.matches ? 0.72 : 1);   // 90° ≈ 1,6 s · 180° ≈ 2,5 s
    const hundir = Math.min(0.08, total / 2400);                // el cubo "se aleja" un poco al girar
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
        escala = 1 - hundir * Math.sin(Math.PI * t);
        pintar();
        if (t < 1) { animacion = requestAnimationFrame(paso); return; }
        animacion = 0;
        escala = 1;
        if (!angulo) eje = null;
        pintar();
        if (!cruzado && alCruzarReposo && !eje) alCruzarReposo();
        finGiro = { ...raton };
        resolver();
      };
      animacion = requestAnimationFrame(paso);
    });
  }

  function prepararCaraOculta(nombre) {
    const cfg = ESTADOS[nombre];
    if (!cfg.plantilla) return;
    caraOculta.className = 'cara cara-izq cara-texto ' + cfg.clase;
    caraOculta.innerHTML = '';
    const contenido = document.createElement('div');
    contenido.className = 'cara-contenido';
    contenido.style.transform = cfg.texto;
    contenido.appendChild(document.getElementById(cfg.plantilla).content.cloneNode(true));
    const lista = contenido.querySelector('.cara-lista');
    if (lista && DATOS[nombre]) {
      lista.innerHTML = DATOS[nombre].cartas
        .map((c, i) => `<li><button type="button" data-carta="${i}" tabindex="-1">${c.titulo}</button></li>`).join('');
    }
    caraOculta.appendChild(contenido);
  }

  function mostrarPanel(nombre) {
    document.querySelectorAll('.panel').forEach((p) => {
      if (p.dataset.panel === nombre) {
        p.hidden = false;
        requestAnimationFrame(() => requestAnimationFrame(() => p.classList.add('visible')));
      } else {
        p.classList.remove('visible');
        p.hidden = true;
      }
    });
    document.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.ir === nombre)));
    caraOculta.querySelectorAll('button').forEach((b) => { b.tabIndex = nombre === 'ideas' ? 0 : -1; });
    caraOculta.setAttribute('aria-hidden', String(nombre !== 'ideas'));
  }

  /* ---------- Tapete (pantallas compactas) ---------- */
  function medirDock() {
    // El cubo guardado mide ~52 px de alto (la proyección isométrica mide √3 veces el lado)
    const lado = cuboVista.offsetWidth || 200;
    escenario.style.setProperty('--k-dock', (52 / (lado * 1.73)).toFixed(4));
  }
  const enTapete = () => 'tapete' in escenario.dataset;
  function abrirTapete(nombre) {
    medirDock();
    escenario.dataset.tapete = nombre;
    document.body.classList.add('con-tapete');
    dock.setAttribute('aria-label', T.cambiarMenuAhora((DATOS[nombre] || {}).titulo || nombre));
  }
  function cerrarTapete() {
    if (!enTapete()) return;
    delete escenario.dataset.tapete;
    document.body.classList.remove('con-tapete');
  }
  dock.addEventListener('click', () => ir('reposo'));
  window.addEventListener('resize', medirDock, { passive: true });
  compacto.addEventListener('change', () => {
    if (!compacto.matches) cerrarTapete();
    else if (estado !== 'reposo' && escenario.dataset.estado === estado) abrirTapete(estado);
  });

  async function ir(nombre) {
    const cfg = ESTADOS[nombre];
    if (!cfg || nombre === estado) return;
    cancelarInvitacion();
    enInvitacion = false;
    if (nombre !== 'reposo') interactuo = true;
    estado = nombre;
    mostrarPanel(null);
    recogerMazo();
    cerrarTapete();
    escenario.dataset.estado = 'girando';
    await animarA(cfg.eje, cfg.angulo, () => prepararCaraOculta(nombre));
    if (estado !== nombre) return;            // otro giro tomó el relevo
    escenario.dataset.estado = nombre;
    escenario.dataset.lado = nombre === 'educativa' ? 'invertido' : 'normal';
    // De vuelta al inicio: tras 3 segundos el cubo vuelve a invitar
    if (nombre === 'reposo') invitar(3000);
    if (nombre !== 'reposo') {
      if (compacto.matches) {
        // El cubo se guarda y la cara se despliega; luego se reparten las cartas sobre el tapete
        abrirTapete(nombre);
        await espera(480);
        if (estado !== nombre) return;
      }
      mostrarPanel(nombre);
      await repartirMazo(nombre);
      // En pantallas compactas la primera carta se destapa sola: la información queda a la vista
      if (compacto.matches && estado === nombre && mazoDe === nombre && !destapada) mostrarCarta(0);
    }
  }

  /* ---------- Interacción con las caras (siempre activas) ---------- */
  let caraEnEspera = null;
  let temporizador = 0;

  /* Luz en el trazo: se esparce desde el punto tocado y solo ilumina el surco tallado */
  const apagados = new WeakMap();
  function encender(cara, x, y, ms) {
    clearTimeout(apagados.get(cara));
    if (x != null) { cara.style.setProperty('--lx', x + '%'); cara.style.setProperty('--ly', y + '%'); }
    cara.style.setProperty('--t-luz', (reducido.matches ? 0 : ms) + 'ms');
    cara.classList.add('encendida');
  }
  function apagar(cara, tras = 0) {
    clearTimeout(apagados.get(cara));
    apagados.set(cara, setTimeout(() => cara.classList.remove('encendida'), tras));
  }
  const puntoEn = (cara, e) => {
    const w = cara.offsetWidth || 1, h = cara.offsetHeight || 1;
    const x = e && typeof e.offsetX === 'number' && e.target === cara ? (e.offsetX / w) * 100 : 50;
    const y = e && typeof e.offsetY === 'number' && e.target === cara ? (e.offsetY / h) * 100 : 50;
    return [Math.max(0, Math.min(100, x)), Math.max(0, Math.min(100, y))];
  };
  // Al elegir una cara, su trazo queda encendido durante el giro y luego se apaga despacio
  function elegirCara(cara, e) {
    const [x, y] = puntoEn(cara, e);
    encender(cara, x, y, 520);
    apagar(cara, 1900);
  }

  function soltarCara() {
    clearTimeout(temporizador);
    if (caraEnEspera) { caraEnEspera.classList.remove('cargando'); apagar(caraEnEspera); }
    caraEnEspera = null;
  }
  const destinoDe = (cara) => (cara.dataset.ir === estado ? 'reposo' : cara.dataset.ir);

  function apuntarCara(cara) {
    if ((girando() && !enInvitacion) || caraEnEspera === cara) return;
    cancelarInvitacion();
    soltarCara();
    caraEnEspera = cara;
    // Otra cara: respuesta rápida. La cara actual: hay que quedarse un momento para volver.
    const ms = estado === 'reposo' ? 220 : (cara.dataset.ir === estado ? 1000 : 420);
    cara.style.setProperty('--carga', ms + 'ms');
    requestAnimationFrame(() => { cara.classList.add('cargando'); encender(cara, null, null, ms); });
    temporizador = setTimeout(() => {
      const destino = destinoDe(cara);
      clearTimeout(temporizador);
      cara.classList.remove('cargando');
      caraEnEspera = null;
      apagar(cara, 1900);
      ir(destino);
    }, ms);
  }

  document.addEventListener('pointermove', (e) => { raton = { x: e.clientX, y: e.clientY }; }, { passive: true });

  document.querySelectorAll('.cara-patron').forEach((cara) => {
    cara.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || enTapete()) return;
      // La luz sigue al cursor como una linterna sobre la piedra
      if (!cara.classList.contains('encendida')) { const [x, y] = puntoEn(cara, e); cara.style.setProperty('--lx', x + '%'); cara.style.setProperty('--ly', y + '%'); }
      cara.classList.add('linterna');
      if (girando() && !enInvitacion) return;
      // Tras un giro, espera a que el cursor se mueva de verdad antes de volver a girar
      if (Math.hypot(e.clientX - finGiro.x, e.clientY - finGiro.y) < 6) return;
      finGiro = { x: -999, y: -999 };
      apuntarCara(cara);
    });
    cara.addEventListener('pointerleave', () => { cara.classList.remove('linterna'); if (caraEnEspera === cara) soltarCara(); });
    cara.addEventListener('click', (e) => {
      // Cubo guardado en la esquina: tocarlo lo trae de vuelta para elegir otro menú
      if (enTapete()) { soltarCara(); ir('reposo'); return; }
      const destino = destinoDe(cara);
      soltarCara();
      elegirCara(cara, e);
      ir(destino);
    });
  });

  // Volver al reposo: tecla Esc o clic en el fondo vacío
  document.addEventListener('keydown', (e) => {
    if (!mesa.hidden) {
      if (e.key === 'Escape') { if (!reproductor.hidden) cerrarVideo(); else cerrarMesa(); }
      else if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && reproductor.hidden) { e.preventDefault(); pasarCaso(e.key === 'ArrowRight' ? 1 : -1); }
      return;
    }
    if (e.key === 'Escape' && estado !== 'reposo') ir('reposo');
    if (!zonaMazo.hidden && (e.key === 'ArrowRight' || e.key === 'ArrowLeft') && !e.target.closest('input, textarea')) {
      e.preventDefault();
      pasar(e.key === 'ArrowRight' ? 1 : -1);
    }
  });
  document.addEventListener('click', (e) => {
    if (estado === 'reposo' || !mesa.hidden || compacto.matches) return;
    if (e.target.closest('.cubo, .panel, .mazo-zona, .selector, .mesa, a, button')) return;
    ir('reposo');
  });
  document.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => ir(estado === chip.dataset.ir ? 'reposo' : chip.dataset.ir));
  });

  /* ======================= MENÚS ======================= */
  document.querySelectorAll('.panel').forEach((panel) => {
    const datos = DATOS[panel.dataset.panel];
    if (!datos) return;
    panel.querySelector('.panel-lista').innerHTML = datos.cartas
      .map((c, i) => `<li><button type="button" data-carta="${i}"${c.enlaces || c.datos ? ` class="con-enlace" title="${T.incluyeEnlaces}"` : ''}>${c.titulo}</button></li>`).join('');
  });
  escenario.addEventListener('click', (e) => {
    const boton = e.target.closest('[data-carta]');
    if (!boton || estado === 'reposo') return;
    mostrarCarta(Number(boton.dataset.carta));
  });

  /* ======================= MAZO DE CARTAS ======================= */
  let mazoDe = null;      // categoría del mazo
  let orden = [];         // índices de carta; orden[0] es la carta de arriba
  let destapada = false;  // la carta de arriba está boca arriba
  let ocupadoMazo = false;

  const giroDe = (i) => (((i * 37) % 9) - 4) * 0.7;   // leve desorden de un mazo real

  function htmlCarta(c, i, total, datos) {
    const enlaces = (c.enlaces || [])
      .map((l) => (l.accion
        ? `<li><button type="button" class="carta-accion" data-accion="${l.accion}">${l.texto}</button></li>`
        : `<li><a href="${l.url}" target="_blank" rel="noopener">${l.texto}</a></li>`)).join('');
    const datosContacto = (c.datos || [])
      .map((d) => `<a href="${d.url}" target="_blank" rel="noopener"><small>${d.etiqueta}</small><span>${d.texto}</span></a>`).join('');
    return `
      <div class="carta-cara">
        <p class="carta-lema">${c.lema || ''}</p>
        <h3>${c.titulo}</h3>
        ${c.texto ? `<p>${c.texto}</p>` : ''}
        ${datosContacto ? `<div class="carta-datos">${datosContacto}</div>` : ''}
        ${enlaces ? `<ul class="carta-enlaces${c.enlacesEnLinea ? ' en-linea' : ''}">${enlaces}</ul>` : ''}
      </div>
      <div class="carta-dorso"></div>`;
  }

  function colocar() {
    const n = orden.length;
    orden.forEach((i, p) => {
      const el = mazo.children[i];
      const arriba = p === 0 && destapada;
      const dx = p * 3, dy = p * -3;
      el.style.zIndex = String(n - p);
      el.style.transform = `translate(${dx}px, ${dy}px) rotate(${arriba ? 0 : giroDe(i)}deg) rotateY(${arriba ? 0 : 180}deg)`;
      el.classList.toggle('boca-abajo', !arriba);
      el.setAttribute('aria-hidden', String(!arriba));
      el.querySelectorAll('a, button').forEach((a) => { a.tabIndex = arriba ? 0 : -1; });
    });
    const arriba = destapada ? orden[0] : -1;
    contador.textContent = destapada ? `${orden[0] + 1} / ${n}` : T.cartas(n);
    document.querySelectorAll('[data-carta]').forEach((b) => b.setAttribute('aria-current', String(Number(b.dataset.carta) === arriba && !!b.closest(`[data-panel="${mazoDe}"], #cara-oculta`))));
    zonaMazo.classList.toggle('con-carta', destapada);
    // Tira de fichas (celulares pequeños): lleva a la vista la ficha de la carta abierta
    const actualBtn = document.querySelector(`[data-panel="${mazoDe}"] [data-carta="${arriba}"]`);
    const tira = actualBtn && actualBtn.closest('.panel-lista');
    if (tira && tira.scrollWidth > tira.clientWidth + 4) {
      tira.scrollTo({ left: actualBtn.parentElement.offsetLeft - 14, behavior: reducido.matches ? 'auto' : 'smooth' });
    }
  }

  async function repartirMazo(nombre) {
    const datos = DATOS[nombre];
    if (!datos) return;
    mazoDe = nombre;
    mazo.dataset.mazo = nombre;
    const total = datos.cartas.length;
    mazo.innerHTML = datos.cartas.map((c, i) =>
      `<article class="carta boca-abajo" data-i="${i}" aria-label="${c.titulo}">${htmlCarta(c, i, total, datos)}</article>`).join('');
    orden = datos.cartas.map((_, i) => i);
    destapada = false;
    zonaMazo.hidden = false;
    zonaMazo.classList.remove('saliendo');
    // Reparto: las cartas llegan una a una
    [...mazo.children].forEach((el, i) => {
      el.style.transition = 'none';
      el.style.transform = `translate(calc(var(--carta-w) * .9), 60px) rotate(${14 + i * 4}deg) rotateY(180deg)`;
    });
    mazo.offsetWidth;   // aplica el estado inicial
    const n = orden.length;
    [...mazo.children].forEach((el, i) => {
      el.style.transition = '';
      el.style.transitionDelay = reducido.matches ? '0ms' : `${(n - 1 - i) * 70}ms`;
    });
    colocar();
    await espera(n * 70 + 700);
    [...mazo.children].forEach((el) => { el.style.transitionDelay = ''; });
  }

  function recogerMazo() {
    if (zonaMazo.hidden) return;
    const actual = mazoDe;
    [...mazo.children].forEach((el, i) => {
      el.style.transitionDelay = `${i * 30}ms`;
      el.style.transform = `translate(-40px, 60px) rotate(-8deg) rotateY(180deg)`;
    });
    zonaMazo.classList.remove('con-carta');
    zonaMazo.classList.add('saliendo');
    setTimeout(() => {
      if (mazoDe === actual && estado !== actual) { zonaMazo.hidden = true; mazo.innerHTML = ''; mazoDe = null; }
    }, reducido.matches ? 0 : 520);
  }

  // Saca la carta i del mazo y la pone boca arriba encima
  async function mostrarCarta(i) {
    if (!orden.length || ocupadoMazo || estado !== mazoDe) return;
    if (destapada && orden[0] === i) {
      const el = mazo.children[i];
      el.animate([{ translate: '0 0' }, { translate: '0 -10px' }, { translate: '0 0' }], { duration: 380, easing: 'ease-out' });
      return;
    }
    ocupadoMazo = true;
    const el = mazo.children[i];
    const anterior = destapada ? orden[0] : -1;
    if (!(orden[0] === i && !destapada)) {
      // 1. La carta sale del mazo hacia un lado
      el.classList.add('robando');
      el.style.zIndex = '99';
      el.style.transform = `translate(calc(var(--carta-w) * .62), -18px) rotate(9deg) rotateY(180deg)`;
      await espera(700);
      el.classList.remove('robando');
    }
    // 2. Pasa arriba del mazo y se voltea; la anterior vuelve boca abajo al fondo
    orden = orden.filter((x) => x !== i && x !== anterior);
    orden.unshift(i);
    if (anterior >= 0) orden.push(anterior);
    destapada = true;
    colocar();
    await espera(1050);
    ocupadoMazo = false;
  }

  function pasar(paso) {
    if (!orden.length) return;
    if (!destapada) { mostrarCarta(orden[0]); return; }
    const n = orden.length;
    const actual = orden[0];
    mostrarCarta((actual + paso + n) % n);
  }

  // Deslizar el dedo sobre el mazo pasa las cartas
  let toque = null;
  let deslizo = false;
  mazo.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse') return;
    toque = { x: e.clientX, y: e.clientY };
  });
  mazo.addEventListener('pointerup', (e) => {
    if (!toque) return;
    const dx = e.clientX - toque.x, dy = e.clientY - toque.y;
    toque = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      deslizo = true;
      setTimeout(() => { deslizo = false; }, 350);
      pasar(dx < 0 ? 1 : -1);
    }
  });
  mazo.addEventListener('pointercancel', () => { toque = null; });

  mazo.addEventListener('click', (e) => {
    if (deslizo) return;
    if (e.target.closest('a')) return;
    const accion = e.target.closest('[data-accion]');
    if (accion) { if (accion.dataset.accion === 'portafolio') abrirMesa(accion); return; }
    const carta = e.target.closest('.carta');
    if (!carta) return;
    if (!destapada) mostrarCarta(orden[0]);
    else pasar(1);
  });
  document.getElementById('mazo-sig').addEventListener('click', () => pasar(1));
  document.getElementById('mazo-ant').addEventListener('click', () => pasar(-1));

  /* ======================= MESA DEL PORTAFOLIO ======================= */
  // Un mazo de casos: la botonera y los logos traen al frente el caso elegido
  const PORTA = window.OKA_PORTAFOLIO || { videos: [], clientes: [] };
  const mesa = document.getElementById('mesa');
  const pmazo = document.getElementById('pmazo');
  const botonera = document.getElementById('botonera-casos');
  const reproductor = document.getElementById('reproductor');
  const video = document.getElementById('reproductor-video');
  let disparador = null;

  const CLI = Object.fromEntries(PORTA.clientes.map((c) => [c.id, c]));
  const nombres = (ids) => ids.map((id) => CLI[id] ? CLI[id].nombre : id).join(T.y);
  const relacionTexto = (v) => (v.relacion === 'alianza' ? T.alianza : T.para);
  const logoMini = (id) => {
    const c = CLI[id];
    if (!c) return '';
    return c.logo
      ? `<span class="logo-mini${c.fondo === 'oscuro' ? ' oscuro' : ''}"><img src="${c.logo}" alt="${c.nombre}" loading="lazy"></span>`
      : `<span class="logo-mini texto">${c.corto || c.nombre}</span>`;
  };

  pmazo.innerHTML = PORTA.videos.map((v, i) => `
    <article class="caso" data-caso="${i}" aria-label="${v.titulo}">
      <button type="button" class="caso-foto formato-${v.formato}" data-video="${i}" aria-label="${T.verVideo(v.titulo)}">
        <img src="${v.poster}" alt="" loading="lazy"><span class="caso-play" aria-hidden="true"></span>
      </button>
      <p class="caso-tipo">${v.tipo}</p>
      <h3 class="caso-titulo">${v.titulo}</h3>
      <div class="caso-pie">
        <span class="caso-rel">${relacionTexto(v)} ${nombres(v.clientes)}</span>
      </div>
    </article>`).join('');
  botonera.innerHTML = PORTA.videos.map((v, i) =>
    `<li><button type="button" data-ir-caso="${i}" aria-pressed="false">${v.corto || v.titulo}</button></li>`).join('');
  document.getElementById('fichas').innerHTML = PORTA.clientes.map((c) => `
    <li><button type="button" class="ficha${c.fondo === 'oscuro' ? ' oscuro' : ''}${c.logo ? '' : ' sin-logo'}" data-cliente="${c.id}" aria-pressed="false" title="${c.nombre}">
      ${c.logo ? `<img src="${c.logo}" alt="${c.nombre}" loading="lazy">` : `<span>${c.corto || c.nombre}</span>`}
    </button></li>`).join('');

  let casos = PORTA.videos.map((_, i) => i);   // casos[0] es el caso del frente
  let ocupadoCaso = false;
  const giroCaso = (i) => (((i * 53) % 7) - 3) * 0.9;

  function colocarCasos() {
    const n = casos.length;
    casos.forEach((i, p) => {
      const el = pmazo.children[i];
      el.style.zIndex = String(n - p);
      const visible = p < 4;
      el.style.transform = `translate(${p * 5}px, ${p * -4}px) rotate(${p === 0 ? 0 : giroCaso(i)}deg)`;
      el.style.opacity = visible ? '1' : '0';
      el.classList.toggle('al-frente', p === 0);
      el.setAttribute('aria-hidden', String(p !== 0));
      el.querySelectorAll('button').forEach((b) => { b.tabIndex = p === 0 ? 0 : -1; });
    });
    const actual = casos[0];
    const v = PORTA.videos[actual];
    botonera.querySelectorAll('[data-ir-caso]').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.irCaso) === actual)));
    document.querySelectorAll('.ficha').forEach((f) => f.setAttribute('aria-pressed', String(!!v && v.clientes.includes(f.dataset.cliente))));
    // Las tiras (en celular) llevan a la vista el logo del caso del frente
    const lista = document.getElementById('fichas');
    const logo = lista.querySelector('.ficha[aria-pressed="true"]');
    if (logo && lista.scrollWidth > lista.clientWidth + 4) {
      lista.scrollTo({ left: logo.parentElement.offsetLeft - lista.clientWidth / 2 + logo.offsetWidth / 2, behavior: reducido.matches ? 'auto' : 'smooth' });
    }
    // La botonera lleva a la vista el caso del frente
    const btn = botonera.querySelector(`[data-ir-caso="${actual}"]`);
    if (btn && botonera.scrollWidth > botonera.clientWidth + 4) {
      botonera.scrollTo({ left: btn.parentElement.offsetLeft - botonera.clientWidth / 2 + btn.offsetWidth / 2, behavior: reducido.matches ? 'auto' : 'smooth' });
    }
  }

  async function traerCaso(i) {
    if (ocupadoCaso || !pmazo.children[i]) return;
    cerrarVideo();
    const el = pmazo.children[i];
    if (casos[0] === i) {
      el.animate([{ translate: '0 0' }, { translate: '0 -10px' }, { translate: '0 0' }], { duration: 380, easing: 'ease-out' });
      return;
    }
    ocupadoCaso = true;
    // La tarjeta sale del mazo hacia un lado y vuelve encima de todas
    el.style.opacity = '1';
    el.style.zIndex = '99';
    el.classList.add('sacando');
    el.style.transform = `translate(58%, -14px) rotate(8deg)`;
    await espera(420);
    el.classList.remove('sacando');
    const antes = casos[0];
    casos = casos.filter((x) => x !== i && x !== antes);
    casos.unshift(i);
    casos.push(antes);
    colocarCasos();
    await espera(560);
    ocupadoCaso = false;
  }
  const pasarCaso = (paso) => {
    const n = PORTA.videos.length;
    traerCaso((casos[0] + paso + n) % n);
  };

  botonera.addEventListener('click', (e) => {
    const b = e.target.closest('[data-ir-caso]');
    if (b) traerCaso(Number(b.dataset.irCaso));
  });
  document.getElementById('caso-ant').addEventListener('click', () => pasarCaso(-1));
  document.getElementById('caso-sig').addEventListener('click', () => pasarCaso(1));
  document.getElementById('fichas').addEventListener('click', (e) => {
    const f = e.target.closest('[data-cliente]');
    if (!f) return;
    // El logo trae su caso; si tiene varios, cada toque pasa al siguiente
    const suyos = PORTA.videos.map((v, i) => (v.clientes.includes(f.dataset.cliente) ? i : -1)).filter((i) => i >= 0);
    if (!suyos.length) return;
    const k = suyos.indexOf(casos[0]);
    traerCaso(suyos[(k + 1) % suyos.length]);
  });

  // Deslizar el dedo sobre el mazo de casos
  let toqueCaso = null;
  pmazo.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') toqueCaso = { x: e.clientX, y: e.clientY }; });
  pmazo.addEventListener('pointerup', (e) => {
    if (!toqueCaso) return;
    const dx = e.clientX - toqueCaso.x, dy = e.clientY - toqueCaso.y;
    toqueCaso = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) { deslizo = true; setTimeout(() => { deslizo = false; }, 350); pasarCaso(dx < 0 ? 1 : -1); }
  });
  pmazo.addEventListener('pointercancel', () => { toqueCaso = null; });
  pmazo.addEventListener('click', (e) => {
    if (deslizo) return;
    const c = e.target.closest('[data-video]');
    if (c && Number(c.dataset.video) === casos[0]) abrirVideo(casos[0]);
    else if (e.target.closest('.caso')) pasarCaso(1);
  });

  function abrirMesa(origen) {
    disparador = origen || null;
    mesa.hidden = false;
    document.body.classList.add('con-mesa');
    // Reparto: el mazo llega desde abajo
    [...pmazo.children].forEach((el) => { el.style.transition = 'none'; el.style.transform = 'translate(0, 70px) rotate(-6deg)'; el.style.opacity = '0'; });
    pmazo.offsetWidth;
    [...pmazo.children].forEach((el, i) => { el.style.transition = ''; el.style.transitionDelay = reducido.matches ? '0ms' : `${(PORTA.videos.length - i) * 40}ms`; });
    requestAnimationFrame(() => requestAnimationFrame(() => {
      mesa.classList.add('abierta');
      colocarCasos();
      setTimeout(() => [...pmazo.children].forEach((el) => { el.style.transitionDelay = ''; }), 900);
    }));
    setTimeout(() => document.getElementById('mesa-cerrar').focus(), 50);
  }
  function cerrarMesa() {
    cerrarVideo();
    mesa.classList.remove('abierta');
    setTimeout(() => { mesa.hidden = true; document.body.classList.remove('con-mesa'); if (disparador) disparador.focus(); }, reducido.matches ? 0 : 450);
  }
  function abrirVideo(i) {
    const v = PORTA.videos[i];
    if (!v) return;
    video.src = v.archivo;
    video.poster = v.poster;
    video.dataset.formato = v.formato;
    document.getElementById('reproductor-titulo').textContent = v.titulo;
    document.getElementById('reproductor-tipo').textContent = v.tipo;
    document.getElementById('reproductor-rel').innerHTML = `<span>${relacionTexto(v)}</span>${v.clientes.filter((id) => CLI[id] && CLI[id].logo).map(logoMini).join('')}<span class="reproductor-nombres">${nombres(v.clientes)}</span>`;
    pmazo.classList.add('oculto-mazo');
    reproductor.hidden = false;
    requestAnimationFrame(() => reproductor.classList.add('visible'));
    video.play().catch(() => {});
  }
  function cerrarVideo() {
    if (reproductor.hidden) return;
    video.pause();
    reproductor.classList.remove('visible');
    reproductor.hidden = true;
    video.removeAttribute('src'); video.load();
    pmazo.classList.remove('oculto-mazo');
  }
  document.getElementById('mesa-cerrar').addEventListener('click', cerrarMesa);
  document.getElementById('reproductor-volver').addEventListener('click', cerrarVideo);
  mesa.addEventListener('click', (e) => { if (e.target === mesa) cerrarMesa(); });

  /* ---------- Invitación sin palabras: el cubo se mece y sus trazos se encienden al azar ---------- */
  const carasPatron = [...document.querySelectorAll('.cara-patron')];
  let turnoInvitacion = 0;
  let enInvitacion = false;
  const azar = (a, b) => a + Math.random() * (b - a);
  function cancelarInvitacion() { turnoInvitacion++; }
  async function invitar(retardo) {
    const yo = ++turnoInvitacion;
    if (reducido.matches) return;
    const vigente = () => yo === turnoInvitacion && estado === 'reposo' && mesa.hidden;
    await new Promise((r) => setTimeout(r, retardo));
    for (let ronda = 0; ronda < 3; ronda++) {
      // Tres vaivenes cortos, cada uno sobre un eje distinto y en sentido al azar
      const ejes = ['Y', 'X', 'Z'].sort(() => Math.random() - 0.5);
      for (const ejeMov of ejes) {
        if (!vigente()) return;
        const cara = carasPatron[Math.floor(Math.random() * carasPatron.length)];
        encender(cara, azar(25, 75), azar(25, 75), 750);
        apagar(cara, 1700);
        enInvitacion = true;
        await animarA(ejeMov, (Math.random() < 0.5 ? -1 : 1) * azar(9, 15));
        if (!vigente()) { enInvitacion = false; return; }
        await animarA(null, 0);
        enInvitacion = false;
        if (!vigente()) return;
        await espera(azar(450, 900));
      }
      await espera(4200);
    }
  }
  invitar(1500);

  // Para pruebas
  medirDock();
  window.okaCubo = { abrirMesa, abrirVideo, traerCaso, ir, mostrarCarta, pasar, get estado() { return estado; }, get orden() { return orden.slice(); } };
})();
