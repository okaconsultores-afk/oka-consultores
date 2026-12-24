/* ==========================================================
   Oka Consultores · contenidos de las cartas
   Cada cara del cubo tiene un mazo; cada subtítulo es una carta.
   Para editar textos o enlaces basta con cambiar este archivo.
   ========================================================== */
window.OKA_CONTENIDOS = {
  investigacion: {
    titulo: 'Servicios de investigación',
    dorso: 'img/cara-izquierda.svg',
    cartas: [
      {
        titulo: 'Consultoría en I+C',
        lema: 'Para descubrir creando',
        texto: 'Formulación y desarrollo de procesos de investigación-creación desde y a través del diseño, las artes y las ciencias sociales.'
      },
      {
        titulo: 'Consultoría en investigación social',
        lema: 'Para comprender con otros',
        texto: 'Acompañamiento en la formulación, el trabajo de campo y el análisis de proyectos de investigación con comunidades y organizaciones.'
      },
      {
        titulo: 'Consultoría en investigación educativa',
        lema: 'Para proyectar ideas con estrategia',
        texto: 'Acompañamiento en procesos académicos y de investigación.'
      },
      {
        titulo: 'Sensor de satisfactores',
        lema: 'Para leer las necesidades',
        texto: 'Herramienta para identificar y valorar los satisfactores de las necesidades humanas en grupos y comunidades.',
        enlaces: [{ texto: 'Abrir el sensor de satisfactores', url: 'https://okaconsultores-afk.github.io/sensor-satisfactores/' }]
      },
      {
        titulo: 'Diseñador de talleres de co-creación lúdica',
        lema: 'Para enseñar jugando',
        texto: 'Diseño de actividades y talleres lúdicos que activan la creación colectiva.',
        enlaces: [{ texto: 'Diseña un taller', url: 'https://okaconsultores-afk.github.io/yurupari.github.io/' }]
      }
    ]
  },

  educativa: {
    titulo: 'Servicios de consultoría educativa',
    dorso: 'img/cara-derecha.svg',
    cartas: [
      {
        titulo: 'Diseño instruccional',
        lema: 'Para descubrir nuevas formas de enseñar',
        texto: 'Diseño instruccional participativo: co-diseño de cursos, rutas y videojuegos educativos para crear ambientes lúdicos de aprendizaje.'
      },
      {
        titulo: 'Diseño pedagógico',
        lema: 'Para darle sentido a la enseñanza',
        texto: 'Construcción de modelos, enfoques y estrategias pedagógicas coherentes con cada contexto educativo.'
      },
      {
        titulo: 'Diseño de experiencias de aprendizaje',
        lema: 'Para aprender jugando',
        texto: 'Acompañamiento en el diseño de actividades y ambientes de aprendizaje lúdico.'
      },
      {
        titulo: 'Diseño y desarrollo de contenidos educativos',
        lema: 'Para crear contenidos con contenido',
        texto: 'Diseño y creación colectiva de contenidos para aprender enseñando.'
      },
      {
        titulo: 'Corrección de estilo editorial',
        lema: 'Para conectar ideas con estilo',
        texto: 'Revisión y perfeccionamiento de textos académicos, dando coherencia a las ideas y al discurso.'
      },
      {
        titulo: 'Mapa de experiencias',
        lema: 'Para ver el recorrido completo',
        texto: 'Cartografía de las experiencias de aprendizaje de un programa o institución para reconocer recorridos y oportunidades.',
        enlaces: [{ texto: 'Ver el mapa de experiencias', url: 'https://okaconsultores-afk.github.io/cocreacionsteam.github.io/' }]
      },
      {
        titulo: 'Sensor de emociones',
        lema: 'Para escuchar cómo se vive el aprendizaje',
        texto: 'Herramienta para registrar y visualizar cómo se sienten los participantes a lo largo de una experiencia de aprendizaje, y usar esa lectura emocional para ajustar el diseño de cada sesión.',
        enlaces: [{ texto: 'Abrir el sensor de emociones', url: 'https://okaconsultores-afk.github.io/pulso-experiencia/#/' }]
      }
    ]
  },

  ideas: {
    titulo: 'Tejamos ideas, conectando lenguajes',
    dorso: 'img/cara-superior.svg',
    cartas: [
      {
        titulo: 'Tejidos destacados',
        lema: 'Proyectos y herramientas',
        enlaces: [
          { texto: 'Portafolio de experiencias', accion: 'portafolio' },
          { texto: 'Caja de herramientas', url: 'https://view.genially.com/66be79629428e33156739c24' },
          { texto: 'Brochure', url: 'https://view.genial.ly/65fb4e20e0377d001460410f' }
        ]
      },
      {
        titulo: 'Huellas y memorias',
        lema: 'Lo que el camino nos ha dejado',
        enlaces: [
          { texto: 'Distinción: Egresados destacados, Universidad Pedagógica Nacional', url: 'https://youtu.be/qy67gUjMu7Q' },
          { texto: 'Premio: finalistas del Premio Nacional de Diseño para la Transformación Social', url: 'https://www.elespectador.com/actualidad/el-premio-nacional-de-diseno-para-la-transformacion-social-presenta-sus-finalistas/' },
          { texto: 'Reconocimiento: Grupo de investigación Oka InvestiCreAdora', url: 'https://scienti.minciencias.gov.co/gruplac/jsp/visualiza/visualizagr.jsp?nro=00000000021358' }
        ]
      },
      {
        titulo: 'Publicaciones',
        lema: 'Ideas que circulan',
        texto: 'La producción académica del grupo Oka InvestiCreAdora está registrada en GrupLAC.',
        enlaces: [{ texto: 'Ver producción en GrupLAC', url: 'https://scienti.minciencias.gov.co/gruplac/jsp/visualiza/visualizagr.jsp?nro=00000000021358' }]
      },
      {
        titulo: 'Contacto',
        lema: 'Co-creando desde Bogotá, Colombia',
        datos: [
          { etiqueta: 'Correo', texto: 'okaconsultores@gmail.com', url: 'mailto:okaconsultores@gmail.com' },
          { etiqueta: 'Teléfono / WhatsApp', texto: '(57) 350 592 86 28', url: 'https://wa.me/573505928628' }
        ],
        enlaces: [
          { texto: 'Facebook', url: 'https://www.facebook.com/OkaConsultores' },
          { texto: 'Instagram', url: 'https://www.instagram.com/okaconsultores/' },
          { texto: 'LinkedIn', url: 'https://www.linkedin.com/in/okaconsultor/' },
          { texto: 'YouTube', url: 'https://www.youtube.com/channel/UCg6WZKMpVncCYB6S5W8shnw' }
        ],
        enlacesEnLinea: true
      }
    ]
  }
};

/* Portafolio de experiencias: videos (cartas) y clientes (fichas) */
window.OKA_PORTAFOLIO = {
  // relacion: 'para' (encargo de un cliente) o 'alianza' (trabajo conjunto, investigación)
  videos: [
    { corto: 'Memoria transmedia', titulo: 'Diseño participativo de experiencias transmedia para la restitución de la memoria colectiva', tipo: 'Experiencia transmedia', relacion: 'alianza', clientes: ['udes'],
      archivo: 'media/videos/memoria-transmedia.mp4', poster: 'media/posters/memoria-transmedia.jpg', formato: 'horizontal' },
    { corto: 'Co-creación lúdica', titulo: 'Modelo pedagógico de co-creación lúdica', tipo: 'Modelo pedagógico', relacion: 'para', clientes: ['profamilia'],
      archivo: 'media/videos/modelo-co-creacion-ludica.mp4', poster: 'media/posters/modelo-co-creacion-ludica.jpg', formato: 'horizontal' },
    { corto: 'Simulador urbano', titulo: 'Simulador del comportamiento en el espacio urbano', tipo: 'Resultado de investigación', relacion: 'alianza', clientes: ['unal-manizales'],
      archivo: 'media/videos/simulador-espacio-urbano.mp4', poster: 'media/posters/simulador-espacio-urbano.jpg', formato: 'horizontal' },
    { corto: 'Chuspa', titulo: 'Ecosistema transmedia «Chuspa»', tipo: 'Resultado de investigación', relacion: 'alianza', clientes: ['minciencias', 'u-caldas'],
      archivo: 'media/videos/chuspa.mp4', poster: 'media/posters/chuspa.jpg', formato: 'vertical' },
    { corto: 'Veedurías', titulo: 'Multimedia sobre veedurías ciudadanas', tipo: 'Multimedia educativa', relacion: 'para', clientes: ['procuraduria'],
      archivo: 'media/videos/veedurias-ciudadanas.mp4', poster: 'media/posters/veedurias-ciudadanas.jpg', formato: 'horizontal' },
    { corto: 'Serious games', titulo: 'Diseño participativo de serious games', tipo: 'Serious game', relacion: 'para', clientes: ['u-la-salle'],
      archivo: 'media/videos/diseno-participativo.mp4', poster: 'media/posters/diseno-participativo.jpg', formato: 'cuadrado' },
    { corto: 'Recursos interactivos', titulo: 'Recursos educativos digitales interactivos', tipo: 'Objetos virtuales de aprendizaje', relacion: 'para', clientes: ['uninorte'],
      archivo: 'media/videos/uninorte.mp4', poster: 'media/posters/uninorte.jpg', formato: 'horizontal' }
  ],
  // logo: archivo original, sin intervenir. fondo: 'oscuro' para logos blancos.
  clientes: [
    { id: 'profamilia', nombre: 'Profamilia', logo: 'media/clientes/profamilia.png' },
    { id: 'procuraduria', nombre: 'Procuraduría General de la Nación', logo: 'media/clientes/procuraduria.png' },
    { id: 'udes', nombre: 'Universidad de Santander (UDES)', logo: 'media/clientes/udes.png' },
    { id: 'u-la-salle', nombre: 'Universidad de La Salle', logo: 'media/clientes/u-la-salle.png', fondo: 'oscuro' },
    { id: 'unal-manizales', nombre: 'Universidad Nacional de Colombia, sede Manizales', logo: 'media/clientes/unal-manizales.png' },
    { id: 'minciencias', nombre: 'Ministerio de Ciencia, Tecnología e Innovación (Minciencias)', logo: 'media/clientes/minciencias.png' },
    { id: 'u-caldas', nombre: 'Universidad de Caldas', logo: 'media/clientes/u-caldas.png' },
    { id: 'uninorte', nombre: 'Universidad del Norte', logo: 'media/clientes/uninorte.webp' }
  ]
};
