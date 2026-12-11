export type ProjectCategory =
  | 'Empresarial'
  | 'SaaS'
  | 'Fintech / Full Stack'
  | 'Productividad'

export type ProjectFilterTag = 'Todos' | 'Full Stack' | 'Python' | 'React / TS' | 'IA'

export interface ProjectScreenshot {
  src: string
  alt: string
  caption: string
  width: number
  height: number
}

export interface ProjectMetric {
  label: string
  value: string
}

export interface Project {
  id: string
  index: string
  title: string
  subtitle: string
  version?: string
  category: ProjectCategory
  year: string
  filterTags: Exclude<ProjectFilterTag, 'Todos'>[]
  summary: string
  problem: string
  solution: string
  architectureDecisions: string[]
  metrics: ProjectMetric[]
  technologies: string[]
  features: string[]
  gallery: ProjectScreenshot[]
  liveUrl?: string
  githubUrl?: string
  recognition?: string
  featured: boolean
}

export const projectFilterTags: ProjectFilterTag[] = [
  'Todos',
  'Full Stack',
  'Python',
  'React / TS',
  'IA',
]

export const projects: Project[] = [
  {
    id: 'hagamas',
    index: '01',
    title: 'HAGA+',
    subtitle: 'Plataforma corporativa de gestión y auditoría de accesos',
    version: 'v2.11.0',
    category: 'Empresarial',
    year: '2026',
    filterTags: ['Full Stack', 'Python'],
    summary:
      'Plataforma web interna que centraliza creaciones, retiros, auditorías CORE contra Directorio Activo y seguimiento Kanban operando 100% offline.',
    problem:
      'Los procesos de creación, retiro y auditoría de accesos dependían de hojas Excel, macros VBA frágiles y redacción manual de correos, generando reprocesos y riesgo operativo.',
    solution:
      'Arquitectura modular en Python + Flask sobre SQLite WAL con capa de servicios desacoplada, frontend reactivo HTMX (navegación SPA) + Alpine.js + Tailwind CSS 4 y View Transitions API.',
    architectureDecisions: [
      'SQLite en modo WAL con 9 índices compuestos y batch lookup en Directorio Activo para erradicar consultas N+1.',
      'Modo "Relámpago Amarillo": 0 blur pesado ni CDNs externos para garantizar 60 FPS en equipos corporativos con 128 MB VRAM.',
      'Motor de parsers extensibles (AuditEngine) que cruza reportes CSV, XLS binarios, XLSX y tablas HTML enmascaradas.',
    ],
    metrics: [
      { label: 'Errores manuales', value: '-95%' },
      { label: 'Tiempo operativo', value: '-40%' },
      { label: 'Suite Pytest', value: '199 tests' },
    ],
    technologies: [
      'Python',
      'Flask',
      'SQLite WAL',
      'HTMX',
      'Alpine.js',
      'Tailwind CSS 4',
      'fpdf2',
      'Pytest',
    ],
    features: [
      'Command Palette Omnibox (Ctrl+K) con búsqueda AD en vivo y edición atómica de cédula',
      'Auditoría automatizada de 10 aplicativos CORE vs. Directorio Activo',
      'Tracker Kanban con detección anti-duplicados en tiempo real',
      'Carga masiva .xlsx en Creaciones, envío por lotes (.eml/.zip) y 23 plantillas PDF',
      'Tablero de notas enriquecidas con capturas embebidas (ClipboardItem HTML+PNG)',
      'Lanzamiento inteligente de apps locales corporativas sin duplicar sesiones',
    ],
    gallery: [
      {
        src: '/projects/hagamas-01-landing.webp',
        alt: 'Pantalla principal de HAGA+ v2.11.0 con diseño Split e identidad Seguros Alfa',
        caption: 'Landing Split con identidad Seguros Alfa x HAGA+, actividad reciente y saludo personalizado.',
        width: 785,
        height: 330,
      },
      {
        src: '/projects/hagamas-02-dashboard.webp',
        alt: 'Dashboard de métricas operativas de HAGA+',
        caption: 'Dashboard con volumen operativo e indicadores de gestión.',
        width: 1280,
        height: 614,
      },
      {
        src: '/projects/hagamas-03-command-palette.webp',
        alt: 'Paleta de comandos Ctrl+K de HAGA+',
        caption: 'Omnibox Ctrl+K para búsqueda instantánea en Directorio Activo, casos y acciones.',
        width: 785,
        height: 330,
      },
      {
        src: '/projects/hagamas-04-auditorias.webp',
        alt: 'Módulo de auditorías CORE en HAGA+',
        caption: 'Motor de auditorías CORE con cruce automatizado contra Directorio Activo.',
        width: 1280,
        height: 614,
      },
      {
        src: '/projects/hagamas-05-kanban.webp',
        alt: 'Tracker Kanban de gestiones en HAGA+',
        caption: 'Tablero Kanban con sincronización reactiva y validación anti-duplicados.',
        width: 1280,
        height: 614,
      },
      {
        src: '/projects/hagamas-06-creaciones.webp',
        alt: 'Módulo de creaciones y generación de plantillas en HAGA+',
        caption: 'Flujo de creaciones, carga masiva .xlsx, Smart Templates y generación documental.',
        width: 1280,
        height: 614,
      },
    ],
    recognition: 'Galardón "Somos Innovadores" — Presidencia Seguros Alfa (2026)',
    featured: true,
  },
  {
    id: 'strimo',
    index: '02',
    title: 'Strimo',
    subtitle: 'SaaS multi-tenant de suscripciones compartidas con IA y pagos Bre-B',
    version: 'v2.2.0',
    category: 'SaaS',
    year: '2026',
    filterTags: ['Full Stack', 'React / TS', 'IA'],
    summary:
      'Plataforma SaaS en producción para dividir suscripciones en COP (equitativa o rotativa), con onboarding por IA en 1 clic, cobros vía Bre-B/QR, recordatorios automáticos por correo y WhatsApp.',
    problem:
      'Administrar suscripciones compartidas entre grupos implica calcular cuotas redondeadas, perseguir pagos cada mes y conciliar comprobantes manualmente sin perder trazabilidad.',
    solution:
      'SPA en React 19 + TypeScript + TanStack Query respaldada por Supabase (PostgreSQL con RLS estricto multi-tenant y 4 Edge Functions) e inferencia con Groq AI.',
    architectureDecisions: [
      'Aislamiento multi-tenant estricto mediante Row Level Security (auth.uid() = user_id) y 4 Edge Functions serverless.',
      'Control de idempotencia con Idempotency-Key + hash SHA-256 del payload para evitar cobros o reportes duplicados.',
      'IA pragmática con Groq (openai/gpt-oss-20b) para onboarding desde texto libre y tono adaptativo según puntualidad histórica.',
    ],
    metrics: [
      { label: 'Estado', value: 'Producción' },
      { label: 'Edge Functions', value: '4 activas' },
      { label: 'Tests Vitest', value: '9 passed' },
    ],
    technologies: [
      'React 19',
      'TypeScript',
      'Supabase',
      'PostgreSQL RLS',
      'Groq AI',
      'Resend',
      'TanStack Query',
      'Tailwind CSS 4',
      'Vitest',
    ],
    features: [
      'Onboarding rápido con IA: describe plataformas y miembros en texto libre y crea todo en 1 clic',
      'Recordatorios automáticos T-5, T0 y T+5 vía Resend con tono adaptado por IA según historial',
      'Página pública /pagar/:token con copia en 1 toque de llave Bre-B, monto exacto y código QR',
      'Confirmación "Ya pagué" con comprobante y bandeja de conciliación en el Dashboard',
      'Estrategias equitativa (redondeo a $100 COP) y rotativa mensual reordenable',
      'Aplicación Web Progresiva (PWA) instalable en Android e iOS, diseño Mobile-First y tema Light/Dark',
    ],
    gallery: [
      {
        src: '/projects/strimo-01-dashboard.webp',
        alt: 'Dashboard principal de Strimo con KPIs de recaudo y cobros pendientes',
        caption: 'Dashboard principal con KPIs, recaudo mensual y bandeja de cobros.',
        width: 1280,
        height: 625,
      },
      {
        src: '/projects/strimo-02-onboarding-ia.webp',
        alt: 'Modal de onboarding rápido con IA de Strimo',
        caption: 'Configuración asistida con Groq AI: convierte texto libre en plataformas y cuotas.',
        width: 1280,
        height: 600,
      },
      {
        src: '/projects/strimo-03-paypage-mobile.webp',
        alt: 'Vista móvil de la página pública de pago /pagar/:token con Bre-B y QR',
        caption: 'Vista móvil /pagar/:token con ahorro mensual, llave Bre-B, QR y botón "Ya pagué".',
        width: 341,
        height: 1280,
      },
      {
        src: '/projects/strimo-04-email-recibo.webp',
        alt: 'Correo transaccional estilo recibo enviado vía Resend',
        caption: 'Correo transaccional vía Resend con desglose, llave Bre-B y enlace directo.',
        width: 684,
        height: 601,
      },
      {
        src: '/projects/strimo-05-whatsapp.webp',
        alt: 'Mensaje de cobro grupal e individual generado para WhatsApp',
        caption: 'Generación de resumen grupal e individual listo para compartir por WhatsApp.',
        width: 446,
        height: 590,
      },
    ],
    liveUrl: 'https://strimoapp.site/',
    githubUrl: 'https://github.com/csabogal/strimo',
    featured: true,
  },
  {
    id: 'pasarela-pagos',
    index: '03',
    title: 'Pasarela de Pagos Full Stack',
    subtitle: 'Checkout React + API REST idempotente en Django con precisión financiera',
    category: 'Fintech / Full Stack',
    year: '2026',
    filterTags: ['Full Stack', 'Python', 'React / TS'],
    summary:
      'Procesador de pagos con tarjeta de crédito construido en Django REST Framework y React/TypeScript, con enmascarado PCI, algoritmo Luhn, cálculo tributario exacto e idempotencia ante reintentos.',
    problem:
      'Los flujos de pago con tarjeta fallan ante reintentos de red (doble cobro), errores de redondeo en punto flotante y exposición accidental de CVV o PAN completo.',
    solution:
      'API REST protegida con JWT en Django + PostgreSQL y cliente de checkout en React + TypeScript con validación en tiempo real, simulación tributaria previa y llave Idempotency-Key.',
    architectureDecisions: [
      'Cálculo financiero estricto con Decimal (ROUND_HALF_UP): 3% comisión + 19% IVA sobre comisión + 1.5% retención en la fuente (5.07% total).',
      'Enmascarado PCI de tarjeta (************1111) validando el CVV en tránsito sin persistirlo ni registrarlo en logs.',
      'Idempotency-Key con replay 200 OK ante reintentos idénticos y 409 Conflict si cambia el payload, orquestado en Docker Compose.',
    ],
    metrics: [
      { label: 'Precisión', value: 'Decimal' },
      { label: 'Seguridad', value: 'PCI + JWT' },
      { label: 'Contrato API', value: 'OpenAPI 3' },
    ],
    technologies: [
      'Django',
      'Django REST Framework',
      'SimpleJWT',
      'PostgreSQL',
      'React',
      'TypeScript',
      'Docker Compose',
      'OpenAPI / Swagger',
      'Pytest',
    ],
    features: [
      'Detección automática de franquicia (VISA, Mastercard, Diners) y validación Luhn en vivo',
      'Desglose tributario transparente antes de confirmar el pago',
      'Autenticación JWT con refresh tokens y documentación interactiva Swagger (/api/docs/)',
      'Soporte dual SQLite en local y PostgreSQL automático vía Docker Compose',
      'Suite de pruebas automatizadas en Pytest validando idempotencia, tipos estrictos y redondeo',
    ],
    gallery: [
      {
        src: '/projects/pasarela-01-checkout.webp',
        alt: 'Interfaz de checkout con detección de tarjeta Visa y desglose tributario en vivo',
        caption: 'Checkout React + TypeScript con detección Luhn, tarjeta en vivo y desglose tributario.',
        width: 898,
        height: 898,
      },
      {
        src: '/projects/pasarela-02-swagger.webp',
        alt: 'Documentación interactiva OpenAPI Swagger con respuesta JWT y enmascarado PCI',
        caption: 'Documentación OpenAPI / Swagger mostrando respuestas enmascaradas con JWT.',
        width: 884,
        height: 890,
      },
      {
        src: '/projects/pasarela-03-pytest.webp',
        alt: 'Ejecución en verde de pruebas automatizadas con Pytest',
        caption: 'Suite Pytest validando reglas tributarias, Luhn e idempotencia.',
        width: 420,
        height: 607,
      },
    ],
    featured: true,
  },
  {
    id: 'agenda-compensacion',
    index: '04',
    title: 'Agenda de Compensación',
    subtitle: 'Motor offline de cronogramas semanales y exportación multiformato',
    category: 'Productividad',
    year: '2026',
    filterTags: ['Full Stack', 'Python'],
    summary:
      'Aplicación web local 100% offline para calcular automáticamente tiempos de ausencia, desplazamientos, festivos y compensación laboral semanal con exportación a Excel, PDF y Outlook (.ics).',
    problem:
      'Calcular manualmente horas de compensación considerando jornadas mixtas, desplazamientos y festivos genera errores frecuentes al reportar el cronograma semanal.',
    solution:
      'Backend Flask + SQLAlchemy sobre SQLite con motor de reglas de negocio en capa de servicios, interfaz Lumina 2.0 (HTMX + Tailwind CSS 4 Light/Dark) y exportadores nativos sin internet.',
    architectureDecisions: [
      'Empaquetado standalone 100% offline (zero-CDN + wheels precompilados) para operar en estaciones Windows corporativas sin salida a internet.',
      'Generación de archivos iCalendar (.ics) con Floating Time estándar para evitar conflictos de zona horaria en Outlook.',
      'Exportación simultánea de tabla diaria en Excel (openpyxl), reporte formal en PDF (ReportLab) y plantilla HTML para correo.',
    ],
    metrics: [
      { label: 'Operación', value: '100% Offline' },
      { label: 'Exportación', value: 'XLSX · PDF · ICS' },
      { label: 'UI', value: 'Lumina 2.0' },
    ],
    technologies: [
      'Python',
      'Flask',
      'SQLAlchemy',
      'SQLite',
      'HTMX',
      'Tailwind CSS 4',
      'openpyxl',
      'ReportLab',
      'Pytest',
    ],
    features: [
      'Motor de reglas que distribuye compensación diaria según festivos y jornadas presenciales',
      'Exportación directa a Excel (.xlsx), PDF (.pdf) y calendario iCalendar (.ics)',
      'Generación de plantilla HTML lista para copiar y pegar en Outlook',
      'Interfaz Lumina 2.0 con modo Claro/Oscuro nativo y drawer lateral de gestión',
    ],
    gallery: [
      {
        src: '/projects/agenda-01-inicio.webp',
        alt: 'Pantalla de inicio de Agenda de Compensación con diseño Lumina 2.0',
        caption: 'Vista principal Lumina 2.0 con acceso a registro semanal y reportes históricos.',
        width: 1280,
        height: 800,
      },
      {
        src: '/projects/agenda-02-cronograma.webp',
        alt: 'Vista de detalle semanal y generación de cronograma en Agenda de Compensación',
        caption: 'Detalle semanal con configuración de festivos, terapias y generador de cronograma.',
        width: 1280,
        height: 800,
      },
    ],
    githubUrl: 'https://github.com/csabogal/agenda-compensacion',
    featured: true,
  },
]
