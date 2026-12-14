/** All portfolio content in one place — add future projects here. Only verified facts. */

export const SECTIONS = {
  root: { sectionId: "00", label: "Portfolio / Home" },
  work: { sectionId: "01", label: "Work" },
  academic: { sectionId: "02", label: "Academic" },
  lab: { sectionId: "03", label: "Lab" },
  experience: { sectionId: "04", label: "Experience" },
  about: { sectionId: "05", label: "About" },
} as const;

type ItemNamespace = "WORK" | "ACADEMIC" | "LAB" | "EXP";
export type ItemId<N extends ItemNamespace = ItemNamespace> = `${N}.${number}`;

function identify<N extends ItemNamespace>(sectionId: string, itemId: ItemId<N>) {
  return { sectionId, itemId };
}

export const EDUCATION = {
  degree: "B.Sc.",
  field: "Computer Science",
  graduation: "2026",
  city: "Gävle",
  university: "University of Gävle",
} as const;

export const PERSON = {
  name: "Eas Alghiad",
  short: "EA",
  education: `${EDUCATION.field}, ${EDUCATION.university}`,
  introduction:
    "Building software, exploring technology and bringing ideas to life through engineering.",
  about: {
    opening: `I'm a ${EDUCATION.field} graduate from the ${EDUCATION.university} with a curiosity for`,
    curiosity: "how things work and how they can be made better.",
    exploration:
      "I enjoy exploring new technologies, working through complex problems and turning ideas into something that actually works. My projects reflect a broad interest in software development, data, visualisation and infrastructure.",
    approach:
      "For me, engineering is as much about understanding the problem as it is about building the solution.",
  },
  contact: {
    email: "easwork10@gmail.com",
    linkedIn: "https://www.linkedin.com/in/eas-alghiad-82a508259/",
    github: "https://github.com/easwork10-bot",
    phone: "0724427800",
    internationalPhone: "+46724427800",
  },
};

const SNABBPROV_STACK = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Express",
  "REST APIs",
  "PostgreSQL",
  "Redis",
  "Docker",
] as const;

export const SNABBPROV = {
  ...identify(SECTIONS.work.sectionId, "WORK.01"),
  name: "Snabbprov",
  subtitle: "Driving Test Availability Platform",
  category: "Full-stack · Automation · Data",
  description:
    "A full-stack platform for monitoring available Swedish driving-test appointment slots, with background watchers, Redis-coordinated polling and snapshot-based availability processing.",
  stack: SNABBPROV_STACK,
  exhibit: {
    subtitle: "Driver test availability platform.",
    description: "Monitors Swedish driving-test slots and alerts users when matching times open.",
    provider: {
      name: "Trafikverket",
      endpoint: "/occasion-bundles",
      method: "POST",
      rateLimit: { code: "429", label: "Rate-limit example", recovery: ["backoff", "retry"] },
    },
    redis: { name: "Redis", summary: "Polling locks · query cache" },
    postgres: { name: "PostgreSQL", summary: "Watchers · snapshots · notifications" },
    bankId: {
      name: "BankID",
      steps: ["Authenticate", "Rotating QR", "Session cookies"],
      session: "Encrypted provider cookies",
    },
    http: {
      name: "HTTP",
      path: "/api/*",
      methods: ["GET", "POST", "PUT"],
      validation: ["CORS", "Zod", "Route validation"],
    },
    docker: { name: "Docker", services: ["app", "worker", "db", "redis"] },
    email: { name: "Email delivery", description: "Transactional email notifications" },
    workflow: [
      "user",
      "create watcher",
      "background worker",
      "Trafikverket",
      "snapshot",
      "diff",
      "notification",
    ],
  } as const,
  featured: {
    tagline: "Finding an opening in time.",
    description:
      "A full-stack system that watches for available driving test appointments and detects changes, so new openings don’t go unnoticed.",
    stack: [
      "TypeScript",
      "Next.js",
      "Redis",
      "PostgreSQL",
    ] satisfies (typeof SNABBPROV_STACK)[number][],
  },
  areas: [
    ["Frontend ↔ backend", "REST communication between the Next.js client and the Express API."],
    ["External integration", "Service integration related to Trafikverket, plus an email service."],
    ["Watchers", "Authentication and user-managed watchers driving background polling."],
    ["Coordination", "Redis-based locking and state management across polling workers."],
    ["Availability", "Snapshot-based processing to detect changes in available slots."],
    ["Resilience", "Retry and backoff handling around external requests."],
    ["Data", "PostgreSQL with versioned database migrations."],
    ["Security", "Encrypted storage of sensitive session data."],
  ] as [string, string][],
};

export const FLYTTRADAR = {
  ...identify(SECTIONS.work.sectionId, "WORK.02"),
  name: "FlyttRadar",
  category: "Data Engineering · Geo · Decision Support",
  description:
    "A data-driven system for detecting and prioritising early public signals of potential residential moves.",
  detail:
    "Public housing information is collected from multiple sources, normalised into a shared domain model and evaluated using evidence, timing and data quality.",
  exhibitDescription:
    "Detects and prioritises early signals of potential residential moves using multiple sources, a shared domain model and evidence.",
  engine: "FlyttSignal",
  relationship: "FlyttSignal is the backend/data engine. FlyttRadar is the operational interface.",
  stack: ["Python", "React", "TypeScript", "REST / OpenAPI", "Alembic", "MapLibre", "Docker"],
  pipeline: [
    "Sources",
    "Adapters",
    "Raw observations",
    "Normalized listings",
    "Lifecycle / revisions",
    "Events",
    "Signals",
    "FlyttScore",
  ],
  areas: [
    [
      "Data ingestion",
      "Source-specific adapters collect information from multiple housing sources.",
    ],
    [
      "Normalization",
      "Source-specific data is transformed into a shared canonical rental listing model.",
    ],
    [
      "Lifecycle",
      "Observations, revisions and meaningful listing changes are tracked without treating every scrape as a new signal.",
    ],
    ["Signal model", "Observed facts are separated from inference before a signal is created."],
    ["Directional timing", "INBOUND and OUTBOUND opportunities use different timing semantics."],
    [
      "FlyttScore",
      "Evidence, Timing and Data Quality are combined into an explainable prioritisation score.",
    ],
    [
      "Geospatial interface",
      "MapLibre-based mapping, clustering and synchronized map/list exploration.",
    ],
    [
      "Data quality",
      "Source traceability, identity, field completeness, consistency and freshness influence the quality of the underlying signal.",
    ],
  ] as [string, string][],
};

const aiLabTitle = ["Self-Hosted AI", "Dev", "Lab"] as const;

export const AI_LAB = {
  ...identify(SECTIONS.lab.sectionId, "LAB.01"),
  name: aiLabTitle.join(" "),
  titleParts: aiLabTitle,
  category: "AI Infrastructure · Developer Tooling",
  description:
    "A private environment for running coding agents against local and cloud language models through one OpenAI-compatible routing layer, with MCP integrations and controlled permissions.",
  stack: [
    "Ubuntu",
    "Docker",
    "Docker Compose",
    "Claude Code",
    "OpenCode",
    "Ollama",
    "OmniRoute",
    "MCP",
    "Tailscale",
  ],
  areas: [
    "Local / cloud LLM routing",
    "Coding agents",
    "OpenAI-compatible APIs",
    "MCP integrations",
    "Reusable instructions",
    "Permissions",
    "Secret handling",
    "Private access",
    "Multi-agent experimentation",
  ],
  overview: [
    { label: "Agents", lines: ["Coding agents"] },
    { label: "Control", lines: ["OmniRoute", "(local / cloud routing)"] },
    { label: "Models", lines: ["Local & cloud LLMs"] },
  ],
  operatingNotes: "Private access via Tailscale · Reusable instructions via MCP",
};

export const INFRA_LAB = {
  ...identify(SECTIONS.lab.sectionId, "LAB.02"),
  name: "Personal Infrastructure Lab",
  category: "Infrastructure",
  description:
    "A self-hosted engineering lab on Ubuntu and Docker: private networking, tunnelled public entry, a reverse proxy, a central identity layer and a set of containerised services.",
  stack: [
    "Ubuntu",
    "Docker",
    "Docker Compose",
    "Tailscale",
    "Cloudflare Tunnel",
    "Nginx Proxy Manager",
    "Authentik",
  ],
  layers: [
    { k: "Edge", v: "Cloudflare Tunnel · Tailscale" },
    { k: "Proxy", v: "Nginx Proxy Manager" },
    { k: "Auth", v: "Authentik", highlight: true },
    { k: "Apps", v: "Nextcloud · Jellyfin · WordPress · Homepage · Uptime Kuma" },
    { k: "Data", v: "MariaDB · persistent volumes" },
  ] as const satisfies readonly { k: string; v: string; highlight?: boolean }[],
};

export type InfrastructureLayer = (typeof INFRA_LAB.layers)[number]["k"];

const thesisTitleLines = ["Bachelor Thesis", "with Lantmäteriet"] as const;
const thesisPrototypeCount = "3";
const thesisParticipantCount = "7";

export const THESIS = {
  ...identify(SECTIONS.academic.sectionId, "ACADEMIC.01"),
  title: thesisTitleLines.join(" "),
  category: "Academic · Research · Visualization",
  summary:
    "Interactive 2D and 3D visualization of deviations and uncertainty in coordinate transformations, evaluated through task-based user testing.",
  documentUrl: "https://hig.diva-portal.org/smash/get/diva2%3A2011143/FULLTEXT01.pdf",
  heroTitleLines: thesisTitleLines,
  heroDescription:
    "Exploring how people understand deviations in coordinate transformations through interactive 2D and 3D visualizations.",
  heroMetrics: [
    { icon: "prototypes", label: "Prototypes", value: thesisPrototypeCount.padStart(2, "0") },
    { icon: "participants", label: "Participants", value: thesisParticipantCount.padStart(2, "0") },
    { icon: "methods", label: "Methods", value: "2D + 3D" },
  ] as const,
  researchProcess: [
    { title: "Research", description: "Define the problem and research scope." },
    { title: "Design", description: "Develop visualization concepts and tasks." },
    { title: "Build", description: "Implement three interactive prototypes." },
    { title: "Test", description: "Conduct task-based testing with seven participants." },
    { title: "Interpret", description: "Analyze results and derive key findings." },
  ] as const,
  methodsDescription:
    "A combination of visualisation techniques, targeted research tasks, and quantitative and qualitative evaluation.",
  methodGroups: [
    { label: "Visualisation methods", items: ["2D Color", "2D Symbolic", "3D Vector"] },
    { label: "Research tasks", items: ["Estimate Z", "Outlier Detection"] },
    { label: "Evaluation", items: ["Quantitative Measures", "Interviews", "Thematic Analysis"] },
  ] as const,
  meta: [
    ["Partner", "Lantmäteriet"],
    ["Prototypes", thesisPrototypeCount],
    ["Participants", thesisParticipantCount],
    ["Method", "Mixed methods"],
  ] as [string, string][],
  method: [
    ["Build", "Three interactive 2D / 3D visualization prototypes in MATLAB."],
    [
      "Test",
      "Task-based user testing with seven participants. The two tasks were Vertical Deviation Estimation (estimating deviation on the Z axis) and Outlier Detection.",
    ],
    ["Measure", "Quantitative measures collected per task."],
    ["Interpret", "Interviews analysed through thematic analysis."],
  ] as [string, string][],
  tools: ["MATLAB", "2D / 3D visualization", "Mixed methods", "User testing"],
};

type AcademicProject = {
  sectionId: typeof SECTIONS.academic.sectionId;
  itemId: ItemId<"ACADEMIC">;
  name: string;
  stack: readonly string[];
  description: string;
};

type AcademicArchiveCategory = {
  category: "software" | "geospatial" | "data";
  title: string;
  description: string;
  projects: readonly AcademicProject[];
};

export const ACADEMIC_ARCHIVE: readonly AcademicArchiveCategory[] = [
  {
    category: "software",
    title: "Software",
    description: "Software engineering & algorithms.",
    projects: [
      {
        sectionId: SECTIONS.academic.sectionId,
        itemId: "ACADEMIC.02",
        name: "Shortest Path Finder",
        stack: ["Java", "Dijkstra", "Graphs", "Priority Queue", "Min-heap"],
        description:
          "Graph modelling · Dijkstra’s algorithm · Swedish city routes: calculation and visualization",
      },
      {
        sectionId: SECTIONS.academic.sectionId,
        itemId: "ACADEMIC.03",
        name: "LinguaLink",
        stack: ["Kotlin", "Android", "Firebase ML Kit"],
        description:
          "Translation · Speech-to-text · Language selection · Model downloads · Validation · Error handling · Testing",
      },
      {
        sectionId: SECTIONS.academic.sectionId,
        itemId: "ACADEMIC.04",
        name: "Fitness Tracking Application",
        stack: ["Java", "MVC", "Swing"],
        description:
          "CSV import · Data persistence · Activity statistics · Charts · Route visualization · MVC",
      },
    ],
  },
  {
    category: "geospatial",
    title: "Geospatial",
    description: "Geospatial applications & spatial systems.",
    projects: [
      {
        sectionId: SECTIONS.academic.sectionId,
        itemId: "ACADEMIC.05",
        name: "Wind Power Site Selection",
        stack: ["C#", "WPF", "ArcGIS Pro SDK"],
        description:
          "Desktop GIS · Terrain and DEM criteria · Land-use, infrastructure and environmental constraints · Buffers · Geoprocessing",
      },
      {
        sectionId: SECTIONS.academic.sectionId,
        itemId: "ACADEMIC.06",
        name: "Wind Turbines & Bird Observations",
        stack: ["JavaScript", "Leaflet", "Turf.js", "GeoServer", "PostGIS"],
        description:
          "Web GIS · WFS layers · Year filtering · Spatial buffers · Nearest observations · Contextual popups · Layer controls",
      },
      {
        sectionId: SECTIONS.academic.sectionId,
        itemId: "ACADEMIC.07",
        name: "Leaderleder",
        stack: ["ArcGIS API for JavaScript", "JSON", "GPX", "Scrum"],
        description:
          "Interactive web mapping · Routes · Points of interest · Temporary markers · Filters · Icons",
      },
    ],
  },
  {
    category: "data",
    title: "Data",
    description: "Spatial data & computational analysis.",
    projects: [
      {
        sectionId: SECTIONS.academic.sectionId,
        itemId: "ACADEMIC.08",
        name: "Agricultural Site Selection",
        stack: ["Landsat", "DEM", "MCA", "AHP"],
        description:
          "Landsat imagery · Elevation models · Multi-criteria suitability and hydrological analysis",
      },
      {
        sectionId: SECTIONS.academic.sectionId,
        itemId: "ACADEMIC.09",
        name: "Wildfire Restoration Assessment",
        stack: ["MATLAB", "RGB", "IR", "NDVI", "NDWI"],
        description:
          "Image processing · Restoration assessment with RGB, infrared imagery, NDVI and NDWI",
      },
    ],
  },
];

export const LEARNIST = {
  ...identify(SECTIONS.experience.sectionId, "EXP.01"),
  when: "Sep 2022 — Mar 2024",
  org: "Learnist",
  role: "Coding Teacher · Part-time",
  description:
    "Introductory programming education with Minecraft, where curiosity, creativity and problem-solving build real skills.",
  points: [
    "Introductory programming education",
    "Minecraft Education Edition",
    "Structured lesson plans",
    "Adapting exercises to different learning levels",
    "Supporting problem-solving and digital skills",
  ],
};

export const EXPERIENCE = [LEARNIST];

export const ABOUT_AREAS = [
  "Full-stack software",
  "AI / agent tooling",
  "Geospatial systems",
  "Data processing",
  "Interactive visualization",
  "Linux / self-hosted infrastructure",
] as const;

export type AboutArea = (typeof ABOUT_AREAS)[number];

/** Illustrative mural annotations, not verified integrations or production measurements. */
export const FLYTTRADAR_MURAL = {
  stages: [
    {
      title: "Multiple sources",
      lines: ["Trafikverket", "Kommuner", "Nyheter"],
    },
    { title: "Adapters", lines: ["fetch", "parse", "validate"] },
    { title: "Normalisation", lines: ["Shared domain model", "FlyttSignal"] },
    { title: "Events & revisions", lines: ["versioned · traceable", "reproducible"] },
    { title: "Signals", lines: ["inbound", "outbound", "confidence", "FlyttScore"] },
  ],
  lifecycle: ["ingest", "normalize", "deduplicate", "enrich", "score", "cluster", "publish"],
  scores: [
    ["evidence", "38"],
    ["timing", "24"],
    ["data quality", "18"],
    ["total", "80 / 100"],
  ],
  geo: [
    "Cluster potential moves",
    "Infrastructure proximity",
    "Commute time",
    "Municipal boundaries",
  ],
  database: {
    name: "PostgreSQL",
    storage: ["Raw · normalised data", "Event log · revisions"],
  },
} as const;
