/* ============================================================
   PROYECTOS · edita este archivo para añadir/quitar tarjetas
   ------------------------------------------------------------
   Campos:
     title       título de la tarjeta
     year        año (número)
     category    categoría temática (se muestra como etiqueta)
     scope       "Profesional" o "Personal" (controla el filtro principal)
     description texto corto (1-2 frases)
     icon        kite, sun, signal, grid, dice, volume, cards
     iconSrc     ruta a un SVG propio (opcional, sustituye a icon)
     tags        array de etiquetas (máx. ~3)
     link        ruta relativa desde la raíz, o null si no hay web
     color       color de acento (hex) para icono, línea y enlace
   ============================================================ */
const PROJECTS = [
  {
    title: "Intersolar Europe 2024",
    year: 2024,
    category: "Energía",
    scope: "Profesional",
    description: "Participación con stand propio en Múnich junto a Entec Solar y Qualifying PhotoVoltaics (QPV), presentando instrumentación y analítica PVET.",
    icon: "sun",
    tags: ["Intersolar", "Entec Solar", "QPV"],
    link: "2024/intersolar.html",
    color: "#fbbf24"
  },
  {
    title: "Analizador de curvas I-V",
    year: 2024,
    category: "Energía",
    scope: "Personal",
    description: "Análisis de curvas I-V fotovoltaicas en el navegador: métricas, corrección a STC, comparativa nominal y detección de escalones.",
    icon: "sun",
    tags: ["Fotovoltaica", "Curvas I-V", "STC"],
    link: "2024/analizadoriv.html",
    color: "#34d399"
  },
  {
    title: "Convertidor PT100 / PT1000",
    year: 2021,
    category: "Instrumentación",
    scope: "Personal",
    description: "Conversión resistencia ↔ temperatura para sondas PT100 y PT1000 según IEC 60751, con tolerancias por clase y corrección de banda.",
    icon: "signal",
    tags: ["RTD", "IEC 60751"],
    link: "2021/pt100.html",
    color: "#7dd3fc"
  },
  {
    title: "Dimensionador Térmico de Strings FV (1000 V / 1500 V)",
    year: 2020,
    category: "Fotovoltaica",
    scope: "Profesional",
    description: "Calcula Voc en frío y Vmp en caliente según coeficientes térmicos para acotar el rango seguro de módulos en serie dentro de la ventana MPPT y Vmax.",
    icon: "sun",
    tags: ["1000/1500 Vdc", "Seguridad FV", "MPPT"],
    link: "2020/dimensionado-strings-fv.html",
    color: "#f59e0b"
  },
  {
    title: "Analizador de Consumo Horario y Autoconsumo FV",
    year: 2019,
    category: "Energía & Datos",
    scope: "Personal",
    description: "Estudio horario aplicado a curvas eléctricas CSV (24h/8760h): compara autoconsumo, excedentes, efecto de batería y ahorro anual estimado.",
    icon: "sun",
    tags: ["Autoconsumo FV", "CSV horario", "Excel / Power BI"],
    link: "2019/autoconsumo-horario.html",
    color: "#fbbf24"
  },
  {
    title: "Contract Management CSP (110 MW)",
    year: 2018,
    category: "Energía",
    scope: "Profesional",
    description: "Gestión contractual y trazabilidad técnica en la central termosolar de torre central Crescent Dunes (Nevada, EE. UU.).",
    icon: "sun",
    tags: ["CSP", "Contract Mgmt", "EE. UU."],
    link: "2018/contract-management-csp.html",
    color: "#fbbf24"
  },
  {
    title: "Auditoría Factura Eléctrica Retail",
    year: 2018,
    category: "Energía",
    scope: "Profesional",
    description: "Automatización VBA/Power BI y peritaje de facturación eléctrica POOL-OMIP sobre 249 locales en España.",
    icon: "grid",
    tags: ["OMIP", "VBA", "Power BI"],
    link: "2018/auditoria-factura-electrica-retail.html",
    color: "#34d399"
  },
  {
    title: "Eficiencia Energética Municipal",
    year: 2018,
    category: "Energía",
    scope: "Profesional",
    description: "Inspección de campo en alumbrado público, cruce DWG/KMZ y soporte al peritaje de inversiones municipales en Madrid.",
    icon: "signal",
    iconSrc: "2018/images/alumbrado-logo.svg",
    tags: ["Alumbrado", "DWG/KMZ", "ISO 2859-1"],
    link: "2018/eficiencia-energetica-municipal.html",
    color: "#22d3ee"
  },
  {
    title: "Due Diligence Técnica · Bangladesh (735 MW)",
    year: 2017,
    category: "Energía",
    scope: "Profesional",
    description: "Auditoría técnica e inspección in situ de dos ciclos combinados (Bibiyana South 400 MW y Siddhirganj 335 MW) tras el concurso de Isolux Corsán.",
    icon: "grid",
    tags: ["Due Diligence", "CCGT", "Bangladesh"],
    link: "2017/dd-bangladesh.html",
    color: "#38bdf8"
  },
  {
    title: "SwissKitePower",
    year: 2013,
    category: "Energía",
    scope: "Profesional",
    description: "Proyecto colaborativo de investigación y desarrollo de energía eólica mediante cometas.",
    icon: "kite",
    iconSrc: "2013/images/skp-logo.svg",
    tags: ["Eólica", "I+D"],
    link: "2013/index.html",
    color: "#38bdf8"
  },
  {
    title: "Cables en redes de transporte",
    year: 2014,
    category: "Energía",
    scope: "Personal",
    description: "Herramienta de cálculo para la sección y la distancia de cables en redes de transporte y distribución, derivada del TFG de 2014.",
    icon: "grid",
    iconSrc: "2014/images/torre-transporte-logo.svg",
    tags: ["Redes de transporte", "Cables", "TFG 2014"],
    link: "2014/red-transporte.html",
    color: "#fbbf24"
  },
  {
    title: "PV Analyzer",
    year: 2015,
    category: "Energía",
    scope: "Profesional",
    description: "Solución de pruebas eléctricas para verificar y diagnosticar el rendimiento de arrays fotovoltaicos.",
    icon: "sun",
    iconSrc: "index/assets/pv-logo.svg",
    tags: ["Fotovoltaica", "Diagnóstico"],
    link: "2015/index.html",
    color: "#fbbf24"
  },
  {
    title: "Time Domain Reflectometer",
    year: 2016,
    category: "Instrumentación",
    scope: "Profesional",
    description: "Prototipo para medir la longitud de cables mediante reflectometría en el dominio del tiempo.",
    icon: "signal",
    tags: ["Instrumentación", "Prototipo"],
    link: null,
    color: "#a78bfa"
  },
  {
    title: "QS Software",
    year: 2017,
    category: "Software",
    scope: "Profesional",
    description: "Software de ingeniería para el análisis de informes generados con SmartPlant3D.",
    icon: "grid",
    tags: ["Ingeniería", "Automatización"],
    link: null,
    color: "#34d399"
  },
  {
    title: "Bingo de Multiplicaciones",
    year: 2025,
    category: "Educación",
    scope: "Personal",
    description: "Bingo interactivo para practicar las tablas de multiplicar de forma divertida.",
    icon: "dice",
    tags: ["Educación", "Interactivo"],
    link: "personal/bingo100.html",
    color: "#f472b6"
  },
  {
    title: "Bingo Speaker",
    year: 2025,
    category: "Educación",
    scope: "Personal",
    description: "Complemento de voz que anuncia los números cantados durante el juego del bingo.",
    icon: "volume",
    tags: ["Voz", "Bingo"],
    link: "personal/bingospeaker.html",
    color: "#fb923c"
  },
  {
    title: "Generador de Cartones",
    year: 2025,
    category: "Herramientas",
    scope: "Personal",
    description: "Genera cartones de bingo de 90 números listos para imprimir o compartir.",
    icon: "cards",
    tags: ["Bingo", "Generador"],
    link: "personal/cartonbingo.html",
    color: "#22d3ee"
  }
];

/* En _preview/ los enlaces suben un nivel. Al copiar a la raíz del sitio,
   cambia esta constante por ''. */
const BASE = '';
