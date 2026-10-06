/** All portfolio content in one place — add future projects here. Only verified facts. */

export const PERSON = {
  name: "Eas Alghiad",
  short: "EA",
  education: "Computer Science, University of Gävle",
};

export const SNABBPROV = {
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

export const AI_LAB = {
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
  name: string;
  group: string;
  stack: string[];
  points: string[];
  purpose?: string;
};

export const ACADEMIC_STANDARD: AcademicProject[] = [
  {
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
    name: "Fitness Tracking Application",
    group: "Software",
    stack: ["Java", "MVC", "Swing"],
    points: ["CSV import", "Persistence", "Statistics", "Charts", "Route visualization"],
  },
  {
    name: "Shortest Path Finder",
    group: "Algorithms",
    stack: ["Java", "Dijkstra", "Graphs", "Priority queue", "Min-heap"],
    points: [],
    purpose: "Calculates and visualizes shortest routes between Swedish cities.",
  },
  {
    name: "Leaderleder",
    group: "Geospatial · Scrum",
    stack: ["ArcGIS API for JavaScript", "JSON", "GPX", "Scrum"],
    points: ["Web mapping", "Route presentation", "POIs", "Temporary markers", "Filters", "Icons"],
  },
];

export const ACADEMIC_DATA: AcademicProject[] = [
  {
    name: "Agricultural Site Selection",
    group: "Data · Remote sensing",
    stack: ["Landsat", "DEM", "MCA", "AHP", "Hydrological analysis"],
    points: [],
  },
  {
    name: "Wildfire Restoration Assessment",
    group: "Data · Image processing",
    stack: ["MATLAB", "RGB / IR", "NDVI", "NDWI", "Image processing"],
    points: [],
  },
];

export const EXPERIENCE = [
  {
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
