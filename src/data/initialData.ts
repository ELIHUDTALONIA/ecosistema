import { Post, BlogArticle, Talk, ReadingSession, MuseumPiece, LibraryResource, PodcastEpisode, StoreItem } from '../types';

export const INITIAL_POSTS: Post[] = [
  {
    id: 'post-1',
    author: {
      name: 'Sofía L' + 'oriente',
      handle: 'sofial_escritora',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
      role: 'Escritor'
    },
    content: '¿Cuántos de ustedes releen lo que escriben al día siguiente o dejan pasar una semana para tener distancia crítica? Yo suelo dejar enfriar el texto al menos siete días. ¡Los adjetivos innecesarios caen como hojas secas en otoño! 🍂 #EscrituraCreativa #ProcesoLiterario',
    timestamp: 'Hace 2 horas',
    likes: 24,
    comments: [
      {
        id: 'comm-1-1',
        author: 'Marcos Benítez',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
        content: 'Totalmente. Releer de inmediato solo me hace caer en bucles obsesivos. ¡Distancia ante todo!',
        timestamp: 'Hace 1 hora'
      },
      {
        id: 'comm-1-2',
        author: 'Elena Rostova',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150',
        content: '¿Siete días? ¡Qué paciencia! Yo no aguanto más de veinticuatro horas antes de meter tijeras jajaja.',
        timestamp: 'Hace 45 minutos'
      }
    ]
  },
  {
    id: 'post-2',
    author: {
      name: 'Daniel Santoro',
      handle: 'daniel_editor',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
      role: 'Editor'
    },
    content: 'Un recordatorio para el taller: El Convenio de Berna protege tu obra de forma automática desde el mismo instante de la creación. No obstante, contar con un certificado de registro digital preciso y fechado te ahorrará dolores de cabeza al subir tu libro a Amazon KDP. Su uso es altamente recomendado para evitar copias no autorizadas.',
    timestamp: 'Hace 5 horas',
    likes: 42,
    comments: [
      {
        id: 'comm-2-1',
        author: 'Lucía Méndez',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
        content: 'Gracias Daniel, la maquetación automática KDP es genial aquí abajo. ¡Ya saqué mi primer certificado!',
        timestamp: 'Hace 3 horas'
      }
    ]
  },
  {
    id: 'post-3',
    author: {
      name: 'Ecos de Papel',
      handle: 'club_ecos',
      avatar: 'https://images.unsplash.com/photo-1513001900722-370f803f498d?auto=format&fit=crop&q=80&w=150',
      role: 'Editor'
    },
    content: '📢 ¡Familia de lectores! Ya están publicadas las próximas charlas para esta semana. Recuerden que sincronizaremos horarios para que tanto LATAM como España puedan participar sin confusiones. ¡Discutiremos \"Pedro Páramo\" de Juan Rulfo en nuestro canal de Discord de Ecos de Papel!',
    timestamp: 'Ayer',
    likes: 56,
    comments: []
  }
];

export const INITIAL_ARTICLES: BlogArticle[] = [
  {
    id: 'art-1',
    title: 'El arte de la elipsis: lo que no se cuenta en el texto',
    excerpt: '¿Por qué omitir detalles cruciales puede generar mayor tensión dramática y complicidad con el lector?',
    content: `La elipsis no es simplemente un vacío o un olvido voluntario; es una de las herramientas más sofisticadas del novelista. Al ocultar cierta información o saltar espacios temporales, obligamos al lector a rellenar las casillas vacías con su propia imaginación y miedos.

Hemingway lo definía perfectamente con su "Teoría del Iceberg": solo el diez por ciento del bloque de hielo se expone sobre el agua, mientras que el noventa restante permanece sumergido, dando sostén estructural y peso conceptual a la historia.

### Cómo aplicar la elipsis de manera eficaz:
1. **Evita la sobre-explicación**: Si dos personajes discuten vehementemente y al capítulo siguiente están desayunando en silencio sepulcral, no expliques que hicieron las paces o decidieron ignorarse; el silencio en la mesa lo dice todo.
2. **Selecciona retazos narrativos**: Muestra el estallido inicial y la ceniza posterior, evita describir el fuego minucioso si no aporta nuevos giros psicológicos.
3. **Confía en tu lector**: Los lectores son inteligentes. Darles puzles inconclusos fomenta una inmersión mucho más apasionante que entregar el informe forense de la acción entera.

En "La trama y el drama", creemos que escribir es, sobre todo, saber borrar con elegancia.`,
    author: 'Daniel Santoro',
    role: 'Director Editorial',
    date: '30 May 2026',
    readTime: '4 min read',
    category: 'Teoría Literaria',
    likes: 88,
    commentsCount: 3,
    commentsList: [
      {
        id: 'c-1',
        author: 'Julieta Valenzuela',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
        content: 'Fascinante artículo. Justo estaba peleando con una escena de transición hiper-detallada. ¡Se va a la papelera!',
        timestamp: 'Hace 1 día'
      }
    ]
  },
  {
    id: 'art-2',
    title: 'La maldición del segundo capítulo: de la idea a la estructura',
    excerpt: '¿Por qué tantas novelas mueren prematuramente en la página 25 y cómo la estructura de tres actos puede salvarte?',
    content: `El inicio de una novela siempre brota con una inyección fulgurante de adrenalina. Creamos un conflicto, definimos un tono y dejamos fluir el entusiasmo inicial. Sin embargo, al cruzar el umbral hacia el desarrollo, la niebla se vuelve densa y muchos manuscritos quedan sepultados en la fosa común del abandono.

Este colapso responde casi siempre a una carencia de andamiaje estructural. No basta con inspirarse; se necesita planificar la curva dramática de tus personajes.

### El antídoto estructural:
- **El detonante temprano**: Asegúrate de que el conflicto irrumpa con fuerza antes de culminar el capítulo uno.
- **Puntos de giro intencionados**: Crea sub-metas para tus héroes antes de conducirlos al clímax final.
- **El Taller del Escritor**: Utiliza fichas de personajes y estructuradores temporales para anticipar baches artísticos antes de cansarte del teclado.

Planifica con brújula, pero escribe con fuego.`,
    author: 'Sofía Loriente',
    role: 'Editora de Contenido',
    date: '28 May 2026',
    readTime: '6 min read',
    category: 'Oficio de Escribir',
    likes: 64,
    commentsCount: 1,
    commentsList: []
  }
];

export const INITIAL_TALKS: Talk[] = [
  {
    id: 'talk-1',
    title: 'El realismo mágico y la soledad de Macondo',
    bookTitle: 'Cien años de soledad',
    author: 'Gabriel García Márquez',
    description: 'Conversatorio sobre la hipérbole y el tiempo circular en la dinastía Buendía. Analizaremos cómo se construye lo fantástico en los márgenes de la cotidianeidad.',
    host: 'Eduardo Galeano (Mod.)',
    participants: 18,
    dateStr: 'Miércoles, 3 de Junio'
  },
  {
    id: 'talk-2',
    title: 'Estructuras de terror gótico y psicología del aislamiento',
    bookTitle: 'Siempre hemos vivido en el castillo',
    author: 'Shirley Jackson',
    description: 'Charla intimista para desentrañar a Merricat Blackwood, su narración poco fiable y cómo Shirley Jackson subvierte las dinámicas familiares norteamericanas.',
    host: 'Lucía Méndez',
    participants: 12,
    dateStr: 'Sábado, 6 de Junio'
  }
];

export const INITIAL_SESSIONS: ReadingSession[] = [
  {
    id: 'session-1',
    bookTitle: 'Pedro Páramo',
    hostName: 'Ramón Gómez',
    discordLink: 'https://discord.gg/ecosdepapel-notasalgargen',
    timeLatam: '17:00 CDMX / Bogotá / Quito (GMT-5)',
    timeSpain: '24:00 Madrid / Barcelona (GMT+2)',
    currentChapter: 'Murmullos - Media novela',
    status: 'En Vivo'
  },
  {
    id: 'session-2',
    bookTitle: 'La metamorfosis',
    hostName: 'Marta Sanz',
    discordLink: 'https://discord.gg/ecosdepapel-notasalgargen',
    timeLatam: '14:00 Lima / Bogotá (GMT-5)',
    timeSpain: '21:00 España Peninsular (GMT+2)',
    currentChapter: 'Capítulo 1 completo',
    status: 'Programada'
  }
];

export const MUSEUM_PIECES: MuseumPiece[] = [
  {
    id: 'piece-1',
    title: 'Los Comentarios Marginales de Samuel T. Coleridge',
    author: 'Samuel Taylor Coleridge',
    period: 'Romanticismo Inglés (1815)',
    description: 'Se le atribuye a Coleridge la popularización de la palabra "marginalia" en el idioma inglés al publicar docenas de anotaciones excéntricas en los bordes de los libros de sus amigos.',
    annotatedExcerpt: '"Esta prosa discurre como un arroyo silvestre; a ratos murmura con mística sabiduría, a ratos se encalla dolorosamente en las zarzas de la pedantería."',
    marginaliaNote: 'Anotada por Coleridge en una edición descuidada de los ensayos de Francis Bacon, quejándose del tono frío del filósofo.',
    curatorNote: 'La palabra de Coleridge inspiró nuestra plataforma "Notas al Margen". Consideraba los bordes blancos como el verdadero campo de batalla hermenéutico de todo lector libre.',
    imageUrl: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 'piece-2',
    title: 'El Último Margen de Pierre de Fermat',
    author: 'Pierre de Fermat',
    period: 'Francia (1637)',
    description: 'El célebre matemático garabateó en los márgenes de un tomo de la Arismética de Diofanto el que se conocería como "El último teorema de Fermat".',
    annotatedExcerpt: '"He descubierto una demostración verdaderamente maravillosa para esta afirmación, pero el margen de este libro es demasiado estrecho para albergarla."',
    marginaliaNote: 'La famosa nota de Fermat que demoró 358 años en ser validada científicamente.',
    curatorNote: 'Este margen representa el cenit de la genialidad literaria e informal: el deseo humano de depositar verdades insondables en los linderos físicos del papel.',
    imageUrl: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 'piece-3',
    title: 'Glosas Emilianenses: Cuna de nuestra lengua',
    author: 'Monjes copistas anónimos',
    period: 'Monasterio de San Millán de la Cogolla (Siglo XI)',
    description: 'Notas apuntadas al margen de un manuscrito en latín vulgar. Son las primeras manifestaciones escritas conservadas en lenguas romances de la península ibérica (proto-castellano y euskera).',
    annotatedExcerpt: '"...con o ajutorio de nuestro dueno Christo dueno Salbator..."',
    marginaliaNote: 'Explicación del monje cansado que traducía términos eclesiásticos latinos difíciles al idioma que realmente hablaba la gente.',
    curatorNote: 'El recordatorio definitivo de que el español nació no en edictos imperiales, sino en los humildes apuntes laterales de traductores agobiados por la sintaxis compleja.',
    imageUrl: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&q=80&w=300'
  }
];

export const COMM_RESOURCES: LibraryResource[] = [
  {
    id: 'res-1',
    title: 'Guía de Márgenes y Sangrías para Amazon KDP (A5 & 6x9)',
    description: 'Estructura lista para imprenta digital. Incluye desglose de bordes internos ("gutter") y márgenes de desborde según paginado total.',
    category: 'Guías KDP',
    fileSize: '1.4 MB',
    downloadCount: 341,
    author: 'Daniel Santoro',
    coinsCost: 0 // Gratis
  },
  {
    id: 'res-2',
    title: 'Plantilla de Word / InDesign para Novela de Ciencia Ficción',
    description: 'Enmaquetado tipográfico preestablecido con fuentes clásicas, páginas de cortesía, dedicatorias y hojas de estilo para subtítulos de capítulos.',
    category: 'Plantillas',
    fileSize: '4.8 MB',
    downloadCount: 198,
    author: 'Sofía Loriente',
    coinsCost: 20
  },
  {
    id: 'res-3',
    title: 'Modelos de Contratos para Cesión de Derechos y Co-ediciones',
    description: 'Modelos adaptados a las legislaciones de LATAM y avalados para cumplir los lineamientos del Convenio de Berna de registro intelectual.',
    category: 'Contratos',
    fileSize: '820 KB',
    downloadCount: 154,
    author: 'Estudio Jurídico Al Margen',
    coinsCost: 40
  },
  {
    id: 'res-4',
    title: 'Manual Práctico de Autoedición y Registro Autoral en España',
    description: 'Proceso paso a paso para el depósito de propiedad intelectual estatal y validación obligatoria para licenciar e-books de distribución internacional.',
    category: 'Manuales',
    fileSize: '2.1 MB',
    downloadCount: 92,
    author: 'Asociación de Autores Ecos de Papel',
    coinsCost: 0 // Gratis
  }
];

export const PODCAST_EPISODES: PodcastEpisode[] = [
  {
    id: 'ep-1',
    title: 'Ep. 42 | El Convenio de Berna explicado para novelistas terrenales',
    episodeNumber: 42,
    duration: '24:12',
    publishedAt: '25 de Mayo, 2026',
    description: '¿Qué es el copyright automático? ¿Qué diferencias hay entre registrar en tu país o confiar en las licencias universales? Hablamos con abogados especialistas en propiedad intelectual e impresión bajo demanda.',
    spotifyUrl: 'https://open.spotify.com/show/notasalgargen-mock-url-42'
  },
  {
    id: 'ep-2',
    title: 'Ep. 41| Sobrevivir a Amazon KDP: Sangrías, Fuentes y Portadas Reales',
    episodeNumber: 41,
    duration: '31:45',
    publishedAt: '18 de Mayo, 2026',
    description: 'Te enseñamos los errores más comunes al exportar a PDF para impresión física. La diferencia entre tipografía digital y tipografía impresa, y cómo calcular el lomo del libro de acuerdo con el gramaje del papel.',
    spotifyUrl: 'https://open.spotify.com/show/notasalgargen-mock-url-41'
  },
  {
    id: 'ep-3',
    title: 'Ep. 40 | El Club "Ecos de Papel" se conecta al mundo',
    episodeNumber: 40,
    duration: '19:40',
    publishedAt: '05 de Mayo, 2026',
    description: 'Nuestra moderadora nos explica cómo gestionamos los debates en vivo conectando participantes de Santiago de Chile, Buenos Aires y Madrid. Consejos para leer activamente tomándote notas al margen sin arruinar tu libro.',
    spotifyUrl: 'https://open.spotify.com/show/notasalgargen-mock-url-40'
  }
];

export const INITIAL_STORE_ITEMS: StoreItem[] = [
  {
    id: 'skin-crimson',
    name: 'Skins de Portada: Carmesí Poético',
    description: 'Fondo rojo vino profundo y tipografía serif romana con detalles de hojas doradas. Le da a tus maquetas y portadas digitales un aire solemne y lírico.',
    price: 30,
    category: 'Skins',
    imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=150',
    accentClass: 'from-rose-950 to-red-800 border-rose-500 text-rose-100 font-serif'
  },
  {
    id: 'skin-gothic',
    name: 'Skins de Portada: Gótico Elegante',
    description: 'Texturas de terciopelo negro y tipografía gótica sutil con rebordes plateados. Perfecto para thrillers oscuros, suspenso o antologías de misterio.',
    price: 45,
    category: 'Skins',
    imageUrl: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=150',
    accentClass: 'from-slate-950 via-zinc-900 to-stone-900 border-purple-900 text-stone-200 font-sans tracking-wide'
  },
  {
    id: 'skin-gold',
    name: 'Skins de Portada: Manuscrito Áureo',
    description: 'Pátina de pan de oro viejo con trazos de pergamino antiguo agrietado. El súmmum de la distinción medieval para narrativa histórica o fantasía heroica.',
    price: 60,
    category: 'Skins',
    imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=150',
    accentClass: 'from-amber-950 via-yellow-950 to-orange-950 border-amber-600 text-amber-100 font-serif'
  },
  {
    id: 'taller-creative-prompts',
    name: 'Paquete Expansivo: 150 Disparadores de Intriga',
    description: 'Desbloquea una veta inagotable de ideas directamente incorporadas como un módulo adicional en tu generador de tramas del Taller de Escritura.',
    price: 25,
    category: 'Taller',
    imageUrl: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=150',
    accentClass: 'bg-emerald-950/60 border-emerald-500/50'
  },
  {
    id: 'maquetador-premium-fonts',
    name: 'Paquete Tipográfico: Clásicos Consolidados',
    description: 'Añade el pack de fuentes tipográficas premium imperecederas: Baskerville, Centaur y Sabon a las opciones de previsualización del maquetador física.',
    price: 40,
    category: 'Maquetación',
    imageUrl: 'https://images.unsplash.com/photo-1526244434292-3b1a3f5a5be0?auto=format&fit=crop&q=80&w=150',
    accentClass: 'bg-indigo-950/60 border-indigo-500/50'
  }
];
