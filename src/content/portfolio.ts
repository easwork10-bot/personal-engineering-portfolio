/** All portfolio content in one place — add future projects here. Only verified facts. */

export const SECTIONS = {
  root: { sectionId: "00", label: "Root" },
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

export const PERSON = {
  name: "Eas Alghiad",
  short: "EA",
  education: "Computer Science, University of Gävle",
};

export const SNABBPROV = {
  ...identify(SECTIONS.work.sectionId, "WORK.01"),
  name: "Snabbprov",
  subtitle: "Driving Test Availability Platform",
  category: "Full-stack · Automation · Data",
  description:
    "A full-stack platform for monitoring available Swedish driving-test appointment slots, with background watchers, Redis-coordinated polling and snapshot-based availability processing.",
  stack: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Express",
    "REST APIs",
    "PostgreSQL",
    "Redis",
    "Docker",
  ],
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

export const AI_LAB = {
  ...identify(SECTIONS.lab.sectionId, "LAB.01"),
  name: "Self-Hosted AI Development Lab",
  category: "Lab · AI Infrastructure · Developer Tooling",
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
};

export const INFRA_LAB = {
  ...identify(SECTIONS.lab.sectionId, "LAB.02"),
  name: "Personal Infrastructure Lab",
  category: "Lab · Infrastructure",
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
  ],
};

export const THESIS = {
  ...identify(SECTIONS.academic.sectionId, "ACADEMIC.01"),
  title: "Bachelor Thesis with Lantmäteriet",
  category: "Academic · Research · Visualization",
  summary:
    "Interactive 2D and 3D visualization of deviations and uncertainty in coordinate transformations, evaluated through task-based user testing.",
  meta: [
    ["Partner", "Lantmäteriet"],
    ["Prototypes", "3"],
    ["Participants", "7"],
    ["Method", "Mixed methods"],
  ] as [string, string][],
  method: [
    ["Build", "Three interactive 2D / 3D visualization prototypes in MATLAB."],
    ["Test", "Task-based user testing with seven participants."],
    ["Measure", "Quantitative measures collected per task."],
    ["Interpret", "Interviews analysed through thematic analysis."],
  ] as [string, string][],
  tools: ["MATLAB", "2D / 3D visualization", "Mixed methods", "User testing"],
};

export type AcademicProject = {
  sectionId: typeof SECTIONS.academic.sectionId;
  itemId: ItemId<"ACADEMIC">;
  name: string;
  group: string;
  stack: string[];
  points: string[];
  purpose?: string;
};

export const ACADEMIC_STANDARD: AcademicProject[] = [
  {
    sectionId: SECTIONS.academic.sectionId,
    itemId: "ACADEMIC.02",
    name: "Wind Power Site Selection",
    group: "Geospatial · Desktop GIS",
    stack: ["C#", "WPF", "ArcGIS Pro SDK"],
    points: [
      "Desktop GIS application",
      "Terrain analysis",
      "Land-use criteria",
      "Infrastructure constraints",
      "Environmental constraints",
      "DEM-derived criteria",
      "Buffer operations",
      "Geoprocessing workflow",
    ],
  },
  {
    sectionId: SECTIONS.academic.sectionId,
    itemId: "ACADEMIC.03",
    name: "Wind Turbines & Bird Observations Web GIS",
    group: "Geospatial · Web GIS",
    stack: ["JavaScript", "Leaflet", "Turf.js", "GeoServer", "PostGIS"],
    points: [
      "WFS layers",
      "Year filtering",
      "Buffer analysis",
      "Nearest observation",
      "Contextual popups",
      "Dynamic controls",
    ],
  },
  {
    sectionId: SECTIONS.academic.sectionId,
    itemId: "ACADEMIC.04",
    name: "LinguaLink",
    group: "Software · Android",
    stack: ["Kotlin", "Android", "Firebase ML Kit"],
    points: [
      "Translation",
      "Speech-to-text",
      "Selectable languages",
      "Model downloads",
      "Validation",
      "Error handling",
      "Functional testing",
    ],
  },
];

export const ACADEMIC_COMPACT: AcademicProject[] = [
  {
    sectionId: SECTIONS.academic.sectionId,
    itemId: "ACADEMIC.05",
    name: "Fitness Tracking Application",
    group: "Software",
    stack: ["Java", "MVC", "Swing"],
    points: ["CSV import", "Persistence", "Statistics", "Charts", "Route visualization"],
  },
  {
    sectionId: SECTIONS.academic.sectionId,
    itemId: "ACADEMIC.06",
    name: "Shortest Path Finder",
    group: "Algorithms",
    stack: ["Java", "Dijkstra", "Graphs", "Priority queue", "Min-heap"],
    points: [],
    purpose: "Calculates and visualizes shortest routes between Swedish cities.",
  },
  {
    sectionId: SECTIONS.academic.sectionId,
    itemId: "ACADEMIC.07",
    name: "Leaderleder",
    group: "Geospatial · Scrum",
    stack: ["ArcGIS API for JavaScript", "JSON", "GPX", "Scrum"],
    points: ["Web mapping", "Route presentation", "POIs", "Temporary markers", "Filters", "Icons"],
  },
];

export const ACADEMIC_DATA: AcademicProject[] = [
  {
    sectionId: SECTIONS.academic.sectionId,
    itemId: "ACADEMIC.08",
    name: "Agricultural Site Selection",
    group: "Data · Remote sensing",
    stack: ["Landsat", "DEM", "MCA", "AHP", "Hydrological analysis"],
    points: [],
  },
  {
    sectionId: SECTIONS.academic.sectionId,
    itemId: "ACADEMIC.09",
    name: "Wildfire Restoration Assessment",
    group: "Data · Image processing",
    stack: ["MATLAB", "RGB / IR", "NDVI", "NDWI", "Image processing"],
    points: [],
  },
];

export const EXPERIENCE = [
  {
    ...identify(SECTIONS.experience.sectionId, "EXP.01"),
    when: "Sep 2022 — Mar 2024",
    org: "Learnist",
    role: "Coding Teacher · Part-time",
    points: [
      "Introductory programming education",
      "Minecraft Education Edition",
      "Structured lesson plans",
      "Adapting exercises to different learning levels",
      "Supporting problem-solving and digital skills",
    ],
  },
];

export const ABOUT_AREAS = [
  "Full-stack software",
  "AI / agent tooling",
  "Geospatial systems",
  "Data processing",
  "Interactive visualization",
  "Linux / self-hosted infrastructure",
];

/** Illustrative mural annotations, not verified integrations or production measurements. */
export const FLYTTRADAR_MURAL = {
  stages: [
    {
      title: "Multiple sources",
      lines: ["Trafikverket · Hemnet", "Kommuner · Bygglov", "Nyheter · fler källor"],
    },
    { title: "Adapters", lines: ["fetch · parse", "validate · transform"] },
    { title: "Normalisation", lines: ["Shared domain model", "FlyttSignal"] },
    { title: "Events & revisions", lines: ["versioned · traceable", "reproducible"] },
    { title: "Signals", lines: ["inbound · outbound", "confidence · FlyttScore"] },
  ],
  lifecycle: ["ingest", "normalize", "deduplicate", "enrich", "score", "cluster", "publish"],
  pipeline: ["Sources", "Adapters", "Normalize", "Domain model", "Events", "Signals"],
  scores: [
    ["evidence", "38"],
    ["timing", "24"],
    ["data quality", "18"],
    ["total", "80 / 100"],
  ],
  geo: [
    "cluster potential moves",
    "infrastructure proximity",
    "commute time",
    "municipal boundaries",
    "MapLibre GL",
    "geospatial indexing",
  ],
  stack: [
    "Python · backend",
    "FastAPI · REST / OpenAPI",
    "React + TypeScript",
    "MapLibre GL · maps",
    "PostgreSQL + PostGIS",
    "Alembic · migrations",
    "Docker · deployment",
    "Typed domain models",
  ],
  schema: [
    "signal_id: string",
    "location: geometry(Point)",
    "type: inbound | outbound",
    "sources: Source[]",
    "evidence: number",
    "timing: string",
    "data_quality: A | B | C",
    "flyttscore: number",
  ],
} as const;
