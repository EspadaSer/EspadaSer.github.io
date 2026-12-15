/* ============================================================
   PROJECTS (EN) · edit this file to add/remove cards
   ============================================================ */
const PROJECTS = [
  {
    title: "Intersolar Europe 2024",
    year: 2024,
    category: "Energy",
    scope: "Professional",
    description: "Attending Munich with our own booth alongside Entec Solar and Qualifying PhotoVoltaics (QPV), showcasing PV field instrumentation and PVET analytics.",
    icon: "sun",
    tags: ["Intersolar", "Entec Solar", "QPV"],
    link: "2024/intersolar.html",
    color: "#fbbf24"
  },
  {
    title: "I-V Curve Analyzer",
    year: 2024,
    category: "Energy",
    scope: "Personal",
    description: "In-browser PV I-V curve analysis: electrical metrics, STC correction, nominal comparison, and step detection.",
    icon: "sun",
    tags: ["Photovoltaics", "I-V Curves", "STC"],
    link: "2024/analizadoriv.html",
    color: "#34d399"
  },
  {
    title: "PT100 / PT1000 Converter",
    year: 2021,
    category: "Instrumentation",
    scope: "Personal",
    description: "Resistance ↔ temperature conversion for PT100 and PT1000 probes per IEC 60751, with tolerance classes and temperature bands.",
    icon: "signal",
    tags: ["RTD", "IEC 60751"],
    link: "2021/pt100.html",
    color: "#7dd3fc"
  },
  {
    title: "PV String Thermal Sizing Tool (1000 V / 1500 V)",
    year: 2020,
    category: "Photovoltaics",
    scope: "Professional",
    description: "Computes cold Voc and hot Vmp from module thermal coefficients to size safe series string counts inside inverter MPPT and Vmax limits.",
    icon: "sun",
    tags: ["1000/1500 Vdc", "PV Safety", "MPPT"],
    link: "2020/dimensionado-strings-fv.html",
    color: "#f59e0b"
  },
  {
    title: "Hourly Load & PV Self-Consumption Analyzer",
    year: 2019,
    category: "Energy & Data",
    scope: "Personal",
    description: "Hourly electricity demand CSV analysis (24h/8760h): compares self-consumption ratio, grid surplus, optional battery impact, and annual savings.",
    icon: "sun",
    tags: ["PV Self-Use", "Hourly CSV", "Excel / Power BI"],
    link: "2019/autoconsumo-horario.html",
    color: "#fbbf24"
  },
  {
    title: "CSP Contract Management (110 MW)",
    year: 2018,
    category: "Energy",
    scope: "Professional",
    description: "Contract management and technical traceability at the Crescent Dunes molten-salt solar tower plant (Nevada, USA).",
    icon: "sun",
    tags: ["CSP", "Contract Mgmt", "USA"],
    link: "2018/contract-management-csp.html",
    color: "#fbbf24"
  },
  {
    title: "Retail Electricity Invoice Audit",
    year: 2018,
    category: "Energy",
    scope: "Professional",
    description: "VBA/Power BI automation and forensic audit of POOL-OMIP electricity billing across 249 restaurant sites in Spain.",
    icon: "grid",
    tags: ["OMIP", "VBA", "Power BI"],
    link: "2018/auditoria-factura-electrica-retail.html",
    color: "#34d399"
  },
  {
    title: "Municipal Energy Efficiency Audit",
    year: 2018,
    category: "Energy",
    scope: "Professional",
    description: "Field verification of street lighting, DWG/KMZ mapping, and audit support for municipal energy investments in Madrid.",
    icon: "signal",
    iconSrc: "../2018/images/alumbrado-logo.svg",
    tags: ["Street Lighting", "DWG/KMZ", "ISO 2859-1"],
    link: "2018/eficiencia-energetica-municipal.html",
    color: "#22d3ee"
  },
  {
    title: "Technical Due Diligence · Bangladesh (735 MW)",
    year: 2017,
    category: "Energy",
    scope: "Professional",
    description: "Independent technical audit and site inspection of two combined-cycle plants (Bibiyana South 400 MW and Siddhirganj 335 MW) following Isolux Corsán's insolvency.",
    icon: "grid",
    tags: ["Due Diligence", "CCGT", "Bangladesh"],
    link: "2017/dd-bangladesh.html",
    color: "#38bdf8"
  },
  {
    title: "SwissKitePower",
    year: 2013,
    category: "Energy",
    scope: "Professional",
    description: "Collaborative R&D project harnessing high-altitude wind energy through autonomous kites.",
    icon: "kite",
    iconSrc: "../2013/images/skp-logo.svg",
    tags: ["Wind", "R&D"],
    link: "2013/index.html",
    color: "#38bdf8"
  },
  {
    title: "Transmission cables",
    year: 2014,
    category: "Energy",
    scope: "Personal",
    description: "Calculation tool for cable cross-section and route distance in transmission and distribution networks, derived from the 2014 final degree project.",
    icon: "grid",
    iconSrc: "../2014/images/torre-transporte-logo.svg",
    tags: ["Transmission grids", "Cables", "TFG 2014"],
    link: "2014/red-transporte.html",
    color: "#fbbf24"
  },
  {
    title: "PV Analyzer",
    year: 2015,
    category: "Energy",
    scope: "Professional",
    description: "Electrical testing solution to verify and diagnose the performance of photovoltaic arrays.",
    icon: "sun",
    iconSrc: "../index/assets/pv-logo.svg",
    tags: ["Photovoltaics", "Diagnostics"],
    link: "2015/index.html",
    color: "#fbbf24"
  },
  {
    title: "Time Domain Reflectometer",
    year: 2016,
    category: "Instrumentation",
    scope: "Professional",
    description: "Prototype for measuring cable length using time-domain reflectometry.",
    icon: "signal",
    tags: ["Instrumentation", "Prototype"],
    link: null,
    color: "#a78bfa"
  },
  {
    title: "QS Software",
    year: 2017,
    category: "Software",
    scope: "Professional",
    description: "Engineering software for analyzing reports generated with SmartPlant3D.",
    icon: "grid",
    tags: ["Engineering", "Automation"],
    link: null,
    color: "#34d399"
  },
  {
    title: "Multiplication Bingo",
    year: 2025,
    category: "Education",
    scope: "Personal",
    description: "Interactive bingo game to practice multiplication tables in a fun way.",
    icon: "dice",
    tags: ["Education", "Interactive"],
    link: "personal/bingo100.html",
    color: "#f472b6"
  },
  {
    title: "Bingo Speaker",
    year: 2025,
    category: "Education",
    scope: "Personal",
    description: "Voice companion that announces called numbers during a 90-ball bingo game.",
    icon: "volume",
    tags: ["Speech", "Bingo"],
    link: "personal/bingospeaker.html",
    color: "#fb923c"
  },
  {
    title: "Bingo Card Generator",
    year: 2025,
    category: "Tools",
    scope: "Personal",
    description: "Generates 90-ball bingo cards ready to play, print, or share.",
    icon: "cards",
    tags: ["Bingo", "Generator"],
    link: "personal/cartonbingo.html",
    color: "#22d3ee"
  }
];

const BASE = '';
