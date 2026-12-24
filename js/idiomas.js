/* ==========================================================
   Oka Consultores · idiomas (español, inglés, portugués)
   - El español vive en index.html y en contenidos.js.
   - Aquí están el inglés y el portugués, en el mismo orden de las cartas.
   - El idioma se elige con ?lang=es|en|pt, se recuerda en el navegador
     y, la primera vez, se toma del idioma del dispositivo.
   ========================================================== */
(function () {
  'use strict';

  const IDIOMAS = { es: 'Español', en: 'English', pt: 'Português' };

  /* ---------- Qué idioma usar ---------- */
  function elegir() {
    const url = new URLSearchParams(location.search).get('lang');
    if (url && IDIOMAS[url]) { try { localStorage.setItem('oka-idioma', url); } catch (e) {} return url; }
    try { const guardado = localStorage.getItem('oka-idioma'); if (guardado && IDIOMAS[guardado]) return guardado; } catch (e) {}
    const nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'es';
    if (/^pt/i.test(nav)) return 'pt';
    if (/^en/i.test(nav)) return 'en';
    return 'es';
  }
  const lang = elegir();

  /* ---------- Textos de la interfaz ---------- */
  const UI = {
    es: {
      cartas: (n) => `${n} cartas`,
      incluyeEnlaces: 'Incluye enlaces',
      cambiarMenuAhora: (t) => `Cambiar menú. Ahora: ${t}`,
      y: ' y ',
      alianza: 'En alianza con',
      para: 'Para',
      verVideo: (t) => `Ver el video: ${t}`,
      idioma: 'Idioma'
    },
    en: {
      cartas: (n) => `${n} cards`,
      incluyeEnlaces: 'Includes links',
      cambiarMenuAhora: (t) => `Change menu. Now: ${t}`,
      y: ' and ',
      alianza: 'In partnership with',
      para: 'For',
      verVideo: (t) => `Watch the video: ${t}`,
      idioma: 'Language'
    },
    pt: {
      cartas: (n) => `${n} cartas`,
      incluyeEnlaces: 'Inclui links',
      cambiarMenuAhora: (t) => `Trocar menu. Agora: ${t}`,
      y: ' e ',
      alianza: 'Em parceria com',
      para: 'Para',
      verVideo: (t) => `Ver o vídeo: ${t}`,
      idioma: 'Idioma'
    }
  };

  /* ---------- Textos fijos de la página (claves de data-i18n) ---------- */
  const PAGINA = {
    en: {
      'doc.titulo': 'Oka Consultores · Research, creation and educational innovation',
      'doc.descripcion': 'A consulting firm in research, creation and educational innovation that connects and develops ideas.',
      'marca': 'Oka Consultores, home',
      'h1': 'Oka Consultores: research, creation and educational innovation',
      'investigacion': 'Research services',
      'educativa': 'Educational consulting services',
      'ideas': "Let's weave ideas, connecting languages",
      'chip.investigacion': 'Research',
      'chip.educativa': 'Educational consulting',
      'chip.ideas': 'Weaving ideas',
      'caras': 'Faces of the cube',
      'carta.ant': 'Previous card',
      'carta.sig': 'Next card',
      'dock': 'Change menu',
      'mesa.lema': 'Featured work',
      'mesa.titulo': 'Portfolio of experiences',
      'mesa.cerrar': 'Close the portfolio',
      'volver': 'Back to the deck',
      'casos': 'Portfolio cases',
      'caso.ant': 'Previous case',
      'caso.sig': 'Next case',
      'fichas': 'Who we have woven with',
      'pie': 'Oka Consultores · Bogotá, Colombia · Tax ID (NIT) 901361754-1'
    },
    pt: {
      'doc.titulo': 'Oka Consultores · Pesquisa, criação e inovação educacional',
      'doc.descripcion': 'Empresa de consultoria em pesquisa, criação e inovação educacional, que conecta e desenvolve ideias.',
      'marca': 'Oka Consultores, início',
      'h1': 'Oka Consultores: pesquisa, criação e inovação educacional',
      'investigacion': 'Serviços de pesquisa',
      'educativa': 'Serviços de consultoria educacional',
      'ideas': 'Teçamos ideias, conectando linguagens',
      'chip.investigacion': 'Pesquisa',
      'chip.educativa': 'Consultoria educacional',
      'chip.ideas': 'Teçamos ideias',
      'caras': 'Faces do cubo',
      'carta.ant': 'Carta anterior',
      'carta.sig': 'Próxima carta',
      'dock': 'Trocar menu',
      'mesa.lema': 'Trabalhos em destaque',
      'mesa.titulo': 'Portfólio de experiências',
      'mesa.cerrar': 'Fechar o portfólio',
      'volver': 'Voltar ao baralho',
      'casos': 'Casos do portfólio',
      'caso.ant': 'Caso anterior',
      'caso.sig': 'Próximo caso',
      'fichas': 'Com quem já tecemos',
      'pie': 'Oka Consultores · Bogotá, Colômbia · NIT 901361754-1'
    }
  };

  /* ---------- Cartas (mismo orden que contenidos.js) ---------- */
  const CARTAS = {
    en: {
      investigacion: [
        { titulo: 'Research-creation (R+C) consulting', lema: 'To discover by creating', texto: 'Designing and carrying out research-creation processes from and through design, the arts and the social sciences.' },
        { titulo: 'Social research consulting', lema: 'To understand with others', texto: 'Support with the design, fieldwork and analysis of research projects with communities and organizations.' },
        { titulo: 'Educational research consulting', lema: 'To project ideas with strategy', texto: 'Support for academic and research processes.' },
        { titulo: 'Satisfier sensor', lema: 'To read needs', texto: 'A tool to identify and assess the satisfiers of human needs in groups and communities.', enlaces: ['Open the satisfier sensor'] },
        { titulo: 'Playful co-creation workshop designer', lema: 'To teach through play', texto: 'Design of playful activities and workshops that spark collective creation.', enlaces: ['Design a workshop'] }
      ],
      educativa: [
        { titulo: 'Instructional design', lema: 'To discover new ways of teaching', texto: 'Participatory instructional design: co-designing courses, learning paths and educational video games to create playful learning environments.' },
        { titulo: 'Pedagogical design', lema: 'To give teaching meaning', texto: 'Building pedagogical models, approaches and strategies that fit each educational context.' },
        { titulo: 'Learning experience design', lema: 'To learn through play', texto: 'Support in designing playful learning activities and environments.' },
        { titulo: 'Educational content design and development', lema: 'To create content with substance', texto: 'Design and collective creation of content for learning by teaching.' },
        { titulo: 'Editorial copyediting', lema: 'To connect ideas with style', texto: 'Review and refinement of academic texts, bringing coherence to ideas and discourse.' },
        { titulo: 'Experience map', lema: 'To see the whole journey', texto: 'Mapping the learning experiences of a program or institution to recognize paths and opportunities.', enlaces: ['See the experience map'] },
        { titulo: 'Emotion sensor', lema: 'To hear how learning feels', texto: 'A tool to record and visualize how participants feel throughout a learning experience, and to use that emotional reading to adjust the design of each session.', enlaces: ['Open the emotion sensor'] }
      ],
      ideas: [
        { titulo: 'Featured work', lema: 'Projects and tools', enlaces: ['Portfolio of experiences', 'Toolbox', 'Brochure'] },
        { titulo: 'Milestones and memories', lema: 'What the journey has left us', enlaces: [
          'Distinction: Outstanding alumni, Universidad Pedagógica Nacional',
          'Award: finalists of the National Design for Social Transformation Award',
          'Recognition: Oka InvestiCreAdora research group'] },
        { titulo: 'Publications', lema: 'Ideas in circulation', texto: 'The academic output of the Oka InvestiCreAdora group is registered in GrupLAC.', enlaces: ['See publications in GrupLAC'] },
        { titulo: 'Contact', lema: 'Co-creating from Bogotá, Colombia', datos: ['Email', 'Phone / WhatsApp'] }
      ]
    },
    pt: {
      investigacion: [
        { titulo: 'Consultoria em pesquisa-criação (P+C)', lema: 'Para descobrir criando', texto: 'Formulação e desenvolvimento de processos de pesquisa-criação a partir e por meio do design, das artes e das ciências sociais.' },
        { titulo: 'Consultoria em pesquisa social', lema: 'Para compreender com os outros', texto: 'Acompanhamento na formulação, no trabalho de campo e na análise de projetos de pesquisa com comunidades e organizações.' },
        { titulo: 'Consultoria em pesquisa educacional', lema: 'Para projetar ideias com estratégia', texto: 'Acompanhamento em processos acadêmicos e de pesquisa.' },
        { titulo: 'Sensor de satisfatores', lema: 'Para ler as necessidades', texto: 'Ferramenta para identificar e avaliar os satisfatores das necessidades humanas em grupos e comunidades.', enlaces: ['Abrir o sensor de satisfatores'] },
        { titulo: 'Criador de oficinas de cocriação lúdica', lema: 'Para ensinar brincando', texto: 'Desenho de atividades e oficinas lúdicas que ativam a criação coletiva.', enlaces: ['Crie uma oficina'] }
      ],
      educativa: [
        { titulo: 'Design instrucional', lema: 'Para descobrir novas formas de ensinar', texto: 'Design instrucional participativo: codesign de cursos, trilhas e videogames educativos para criar ambientes lúdicos de aprendizagem.' },
        { titulo: 'Design pedagógico', lema: 'Para dar sentido ao ensino', texto: 'Construção de modelos, abordagens e estratégias pedagógicas coerentes com cada contexto educacional.' },
        { titulo: 'Design de experiências de aprendizagem', lema: 'Para aprender brincando', texto: 'Acompanhamento no desenho de atividades e ambientes de aprendizagem lúdica.' },
        { titulo: 'Design e desenvolvimento de conteúdos educacionais', lema: 'Para criar conteúdos com conteúdo', texto: 'Desenho e criação coletiva de conteúdos para aprender ensinando.' },
        { titulo: 'Revisão editorial de estilo', lema: 'Para conectar ideias com estilo', texto: 'Revisão e aprimoramento de textos acadêmicos, dando coerência às ideias e ao discurso.' },
        { titulo: 'Mapa de experiências', lema: 'Para ver o percurso completo', texto: 'Cartografia das experiências de aprendizagem de um programa ou instituição para reconhecer percursos e oportunidades.', enlaces: ['Ver o mapa de experiências'] },
        { titulo: 'Sensor de emoções', lema: 'Para escutar como se vive a aprendizagem', texto: 'Ferramenta para registrar e visualizar como os participantes se sentem ao longo de uma experiência de aprendizagem e usar essa leitura emocional para ajustar o desenho de cada sessão.', enlaces: ['Abrir o sensor de emoções'] }
      ],
      ideas: [
        { titulo: 'Trabalhos em destaque', lema: 'Projetos e ferramentas', enlaces: ['Portfólio de experiências', 'Caixa de ferramentas', 'Brochura'] },
        { titulo: 'Marcos e memórias', lema: 'O que o caminho nos deixou', enlaces: [
          'Distinção: Egressos destacados, Universidad Pedagógica Nacional',
          'Prêmio: finalistas do Prêmio Nacional de Design para a Transformação Social',
          'Reconhecimento: Grupo de pesquisa Oka InvestiCreAdora'] },
        { titulo: 'Publicações', lema: 'Ideias que circulam', texto: 'A produção acadêmica do grupo Oka InvestiCreAdora está registrada no GrupLAC.', enlaces: ['Ver a produção no GrupLAC'] },
        { titulo: 'Contato', lema: 'Cocriando desde Bogotá, Colômbia', datos: ['E-mail', 'Telefone / WhatsApp'] }
      ]
    }
  };

  /* ---------- Casos del portafolio (mismo orden que contenidos.js) ---------- */
  const CASOS = {
    en: [
      { corto: 'Transmedia memory', titulo: 'Participatory design of transmedia experiences to restore collective memory', tipo: 'Transmedia experience' },
      { corto: 'Playful co-creation', titulo: 'Pedagogical model of playful co-creation', tipo: 'Pedagogical model' },
      { corto: 'Urban simulator', titulo: 'Simulator of behavior in urban space', tipo: 'Research outcome' },
      { corto: 'Chuspa', titulo: '“Chuspa” transmedia ecosystem', tipo: 'Research outcome' },
      { corto: 'Citizen oversight', titulo: 'Multimedia on citizen oversight committees', tipo: 'Educational multimedia' },
      { corto: 'Serious games', titulo: 'Participatory design of serious games', tipo: 'Serious game' },
      { corto: 'Interactive resources', titulo: 'Interactive digital learning resources', tipo: 'Virtual learning objects' }
    ],
    pt: [
      { corto: 'Memória transmídia', titulo: 'Design participativo de experiências transmídia para a restituição da memória coletiva', tipo: 'Experiência transmídia' },
      { corto: 'Cocriação lúdica', titulo: 'Modelo pedagógico de cocriação lúdica', tipo: 'Modelo pedagógico' },
      { corto: 'Simulador urbano', titulo: 'Simulador do comportamento no espaço urbano', tipo: 'Resultado de pesquisa' },
      { corto: 'Chuspa', titulo: 'Ecossistema transmídia «Chuspa»', tipo: 'Resultado de pesquisa' },
      { corto: 'Veedorias', titulo: 'Multimídia sobre veedorias cidadãs', tipo: 'Multimídia educativa' },
      { corto: 'Serious games', titulo: 'Design participativo de serious games', tipo: 'Serious game' },
      { corto: 'Recursos interativos', titulo: 'Recursos educacionais digitais interativos', tipo: 'Objetos virtuais de aprendizagem' }
    ]
  };

  /* ---------- Aplicar ---------- */
  function traducirContenidos() {
    const datos = window.OKA_CONTENIDOS || {};
    const cartas = CARTAS[lang];
    if (cartas) {
      Object.keys(cartas).forEach((cara) => {
        if (!datos[cara]) return;
        if (PAGINA[lang][cara]) datos[cara].titulo = PAGINA[lang][cara];
        cartas[cara].forEach((t, i) => {
          const c = datos[cara].cartas[i];
          if (!c) return;
          ['titulo', 'lema', 'texto'].forEach((k) => { if (t[k]) c[k] = t[k]; });
          (t.enlaces || []).forEach((txt, j) => { if (c.enlaces && c.enlaces[j]) c.enlaces[j].texto = txt; });
          (t.datos || []).forEach((txt, j) => { if (c.datos && c.datos[j]) c.datos[j].etiqueta = txt; });
        });
      });
    }
    const porta = window.OKA_PORTAFOLIO;
    if (porta && CASOS[lang]) CASOS[lang].forEach((t, i) => { if (porta.videos[i]) Object.assign(porta.videos[i], t); });
  }

  function traducirPagina() {
    document.documentElement.lang = lang;
    const dic = PAGINA[lang];
    if (!dic) return;
    document.title = dic['doc.titulo'];
    document.querySelectorAll('meta[name="description"], meta[property="og:description"]').forEach((m) => m.setAttribute('content', dic['doc.descripcion']));
    document.querySelectorAll('[data-i18n]').forEach((el) => { const v = dic[el.dataset.i18n]; if (v) el.textContent = v; });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => { const v = dic[el.dataset.i18nAria]; if (v) el.setAttribute('aria-label', v); });
    // Las plantillas de las caras ocultas también llevan texto
    document.querySelectorAll('template').forEach((tpl) => {
      tpl.content.querySelectorAll('[data-i18n]').forEach((el) => { const v = dic[el.dataset.i18n]; if (v) el.textContent = v; });
    });
  }

  // Selector: la sigla del idioma junto al logotipo; abre los tres idiomas, cada uno escrito en su lengua.
  // Elegir uno recarga la página en ese idioma (la dirección ?lang= se puede compartir).
  function pintarSelector() {
    const cab = document.querySelector('.cabecera');
    if (!cab) return;
    const nav = document.createElement('nav');
    nav.className = 'idiomas';
    nav.setAttribute('aria-label', UI[lang].idioma);
    nav.innerHTML = `<details>
      <summary><span aria-hidden="true">${lang.toUpperCase()}</span><span class="oculto">${UI[lang].idioma}: ${IDIOMAS[lang]}</span>
        <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></summary>
      <ul>${Object.keys(IDIOMAS).map((k) =>
        `<li><a href="?lang=${k}" hreflang="${k}" lang="${k}"${k === lang ? ' aria-current="true"' : ''}>${IDIOMAS[k]}</a></li>`).join('')}</ul>
    </details>`;
    const det = nav.querySelector('details');
    // Mientras la lista está abierta, la cabecera pasa por encima del cubo
    det.addEventListener('toggle', () => document.body.classList.toggle('idiomas-abiertos', det.open));
    nav.addEventListener('click', (e) => {
      const a = e.target.closest('a[hreflang]');
      if (!a) return;
      e.preventDefault();
      det.open = false;
      if (a.hreflang === lang) return;
      try { localStorage.setItem('oka-idioma', a.hreflang); } catch (err) {}
      const u = new URL(location.href);
      u.searchParams.set('lang', a.hreflang);
      location.replace(u.toString());
    });
    document.addEventListener('click', (e) => { if (det.open && !nav.contains(e.target)) det.open = false; });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && det.open) { det.open = false; det.querySelector('summary').focus(); } });
    cab.appendChild(nav);
  }

  traducirContenidos();
  traducirPagina();
  pintarSelector();
  window.OKA_IDIOMA = lang;
  window.OKA_UI = UI[lang];
})();
