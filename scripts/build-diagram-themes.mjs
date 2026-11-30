// Generates the draw.io and Mermaid theme sheets under
// skills/engineering/diagramming/themes/. Dev-only: a theme sheet is the single
// source of truth an agent copies style strings from, and this script is the
// single source of truth for the sheets. Edit a palette here, run
// `node scripts/build-diagram-themes.mjs`, then re-render each sheet's PNG with
// skills/engineering/diagramming/scripts/render-drawio.mjs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = join(
  new URL("..", import.meta.url).pathname,
  "skills/engineering/diagramming/themes",
);

const MONO =
  "JetBrains Mono,SF Mono,Menlo,Consolas,DejaVu Sans Mono,monospace";
const HAND = "Segoe Print,Bradley Hand,Chalkboard SE,Comic Sans MS,Comic Neue,sans-serif";

// A palette: canvas and text colours, one [fill, stroke] pair per role, and
// the shape language (corner radius, stroke width, extra style).
const themes = {
  slate: {
    about: "Light, rounded, tinted fills. The default.",
    canvas: "#F8FAFC",
    ink: "#0F172A",
    muted: "#5B6474",
    line: "#94A3B8",
    font: MONO,
    arc: 14,
    extra: "",
    roles: {
      frontend: ["#DFF7FB", "#0891B2"],
      backend: ["#DDF6EC", "#059669"],
      database: ["#EEE8FE", "#7C3AED"],
      cloud: ["#FEF3D7", "#D97706"],
      security: ["#FEE9ED", "#E11D48"],
      messagebus: ["#FFEEE0", "#EA580C"],
      external: ["#EBEEF3", "#64748B"],
    },
    status: {
      done: ["#DDF6EC", "#059669"],
      now: ["#DFF7FB", "#0891B2"],
      next: ["#FFFFFF", "#64748B"],
      later: ["#F1F5F9", "#CBD5E1"],
    },
    group: ["#FFFBF0", "#D97706"],
    lane: ["#0F172A", "#0F172A", "#F8FAFC"],
    note: ["#FFFFFF", "#CBD5E1"],
    strong: "#059669",
    async: "#7C3AED",
  },
  midnight: {
    about: "Dark console: deep fills, bright strokes.",
    canvas: "#020617",
    ink: "#F1F5F9",
    muted: "#94A3B8",
    line: "#64748B",
    font: MONO,
    arc: 14,
    extra: "",
    roles: {
      frontend: ["#0B2A3A", "#22D3EE"],
      backend: ["#0A2E26", "#34D399"],
      database: ["#24174A", "#A78BFA"],
      cloud: ["#2E1F0C", "#FBBF24"],
      security: ["#3A0F22", "#FB7185"],
      messagebus: ["#3A2110", "#FB923C"],
      external: ["#1A2333", "#94A3B8"],
    },
    status: {
      done: ["#0A2E26", "#34D399"],
      now: ["#0B2A3A", "#22D3EE"],
      next: ["#0F172A", "#94A3B8"],
      later: ["#0B1220", "#334155"],
    },
    group: ["#0B1220", "#64748B"],
    lane: ["#E2E8F0", "#E2E8F0", "#020617"],
    note: ["#0F172A", "#334155"],
    strong: "#34D399",
    async: "#A78BFA",
  },
  blueprint: {
    about: "Drafting-table blue: square corners, thin bright lines.",
    canvas: "#0A2A40",
    ink: "#E6F6FF",
    muted: "#91B8CA",
    line: "#5C9AB8",
    font: MONO,
    arc: 3,
    extra: "",
    roles: {
      frontend: ["#0F3550", "#66D9EF"],
      backend: ["#0F3550", "#69DFBD"],
      database: ["#0F3550", "#B4A8FF"],
      cloud: ["#0F3550", "#FFD166"],
      security: ["#0F3550", "#FF8DA1"],
      messagebus: ["#0F3550", "#FFAD66"],
      external: ["#0F3550", "#A7CAD9"],
    },
    status: {
      done: ["#12425F", "#69DFBD"],
      now: ["#12425F", "#66D9EF"],
      next: ["#0F3550", "#A7CAD9"],
      later: ["#0A2A40", "#34799A"],
    },
    group: ["#0C3049", "#34799A"],
    lane: ["#D8F3FF", "#D8F3FF", "#0A2A40"],
    note: ["#0C3049", "#34799A"],
    strong: "#69DFBD",
    async: "#B4A8FF",
  },
  sketch: {
    about: "Hand-drawn on paper: reads as a draft, good while the map is still fog.",
    canvas: "#FFFDF7",
    ink: "#1F2937",
    muted: "#6B7280",
    line: "#6B7280",
    font: HAND,
    arc: 14,
    extra: "sketch=1;curveFitting=1;jiggle=2;fillStyle=solid;",
    roles: {
      frontend: ["#D7F2F8", "#334155"],
      backend: ["#D9F2E3", "#334155"],
      database: ["#E8E1FA", "#334155"],
      cloud: ["#FCEFC9", "#334155"],
      security: ["#FBDDE3", "#334155"],
      messagebus: ["#FDE3CF", "#334155"],
      external: ["#ECEEF1", "#334155"],
    },
    status: {
      done: ["#D9F2E3", "#334155"],
      now: ["#FCEFC9", "#334155"],
      next: ["#FFFFFF", "#334155"],
      later: ["#F3F4F6", "#9CA3AF"],
    },
    group: ["#FFFBEA", "#9CA3AF"],
    lane: ["#334155", "#334155", "#FFFDF7"],
    note: ["#FFF9C4", "#9CA3AF"],
    strong: "#1F2937",
    async: "#6B7280",
  },
};

const esc = (s) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function styles(t) {
  const text = `fontFamily=${t.font};fontColor=${t.ink};`;
  const box = (fill, stroke, more = "") =>
    `rounded=1;absoluteArcSize=1;arcSize=${t.arc};whiteSpace=wrap;html=1;${t.extra}fillColor=${fill};strokeColor=${stroke};strokeWidth=2;${text}fontSize=13;spacing=8;${more}`;
  const edge = (stroke, more = "") =>
    `edgeStyle=orthogonalEdgeStyle;rounded=1;html=1;${t.extra}strokeColor=${stroke};strokeWidth=2;endArrow=block;endFill=1;fontFamily=${t.font};fontColor=${t.muted};fontSize=11;labelBackgroundColor=${t.canvas};${more}`;
  const s = {};
  for (const [role, [fill, stroke]] of Object.entries(t.roles))
    s[role] = box(fill, stroke);
  s.done = box(...t.status.done);
  s.now = box(...t.status.now, "strokeWidth=4;fontStyle=1;");
  s.next = box(...t.status.next);
  s.later = box(
    ...t.status.later,
    `dashed=1;dashPattern=6 4;fontColor=${t.muted};`,
  );
  s.lane = box(t.lane[0], t.lane[1], `fontColor=${t.lane[2]};fontStyle=1;`);
  s.note = box(
    ...t.note,
    `strokeWidth=1;fontColor=${t.muted};fontSize=11;align=left;verticalAlign=top;`,
  );
  s.group = `rounded=1;absoluteArcSize=1;arcSize=${t.arc + 6};whiteSpace=wrap;html=1;${t.extra}fillColor=${t.group[0]};strokeColor=${t.group[1]};strokeWidth=2;dashed=1;dashPattern=8 6;container=1;collapsible=0;fontFamily=${t.font};fontColor=${t.group[1]};fontSize=12;fontStyle=1;align=left;verticalAlign=top;spacingLeft=14;spacingTop=8;`;
  s.edge = edge(t.line);
  s["edge-strong"] = edge(t.strong, "strokeWidth=3;");
  s["edge-async"] = edge(t.async, "dashed=1;dashPattern=6 4;");
  s.title = `text;html=1;align=left;verticalAlign=middle;${text}fontSize=20;fontStyle=1;`;
  s.subtitle = `text;html=1;align=left;verticalAlign=middle;fontFamily=${t.font};fontColor=${t.muted};fontSize=12;`;
  s.label = `text;html=1;align=left;verticalAlign=middle;fontFamily=${t.font};fontColor=${t.muted};fontSize=11;fontStyle=1;`;
  return s;
}

function sheet(name, t) {
  const s = styles(t);
  const two = (head, sub) =>
    `<b>${head}</b><br><font style="font-size: 11px" color="${t.muted}">${sub}</font>`;
  const cells = [];
  const vertex = (id, value, style, x, y, w, h, parent = "1") =>
    cells.push(
      `<mxCell id="${id}" value="${esc(value)}" style="${style}" vertex="1" parent="${parent}"><mxGeometry x="${x}" y="${y}" width="${w}" height="${h}" as="geometry" /></mxCell>`,
    );
  const edge = (id, value, style, source, target, parent = "1") =>
    cells.push(
      `<mxCell id="${id}" value="${esc(value)}" style="${style}" edge="1" parent="${parent}" source="${source}" target="${target}"><mxGeometry relative="1" as="geometry" /></mxCell>`,
    );

  vertex("title", `Theme: ${name}`, s.title, 40, 24, 600, 30);
  vertex("subtitle", t.about, s.subtitle, 40, 54, 900, 22);

  vertex("label", "COMPONENT ROLES", s.label, 40, 96, 300, 20);
  const subs = {
    frontend: "UI, clients",
    backend: "services, jobs",
    database: "stores, caches",
    cloud: "infrastructure",
    security: "auth, policy",
    messagebus: "queues, events",
    external: "users, third parties",
  };
  Object.keys(t.roles).forEach((role, i) =>
    vertex(role, two(role, subs[role]), s[role], 40 + i * 164, 124, 148, 64),
  );

  vertex("label-status", "STATUS ROLES", s.label, 40, 216, 300, 20);
  const statusSubs = {
    done: "shipped",
    now: "the slice in flight",
    next: "sharp, queued",
    later: "fog, not yet sharp",
  };
  ["done", "now", "next", "later"].forEach((role, i) =>
    vertex(role, two(role, statusSubs[role]), s[role], 40 + i * 164, 244, 148, 64),
  );
  vertex("lane", "lane", s.lane, 40 + 4 * 164, 244, 148, 40);
  vertex(
    "note",
    "note: a caveat or an open question, kept beside what it annotates",
    s.note,
    40 + 5 * 164,
    244,
    312,
    64,
  );

  vertex("label-structure", "GROUPS AND EDGES", s.label, 40, 336, 300, 20);
  vertex("demo-actor", two("Users", "browser"), s.external, 40, 424, 148, 64);
  vertex("group", "group: a boundary", s.group, 348, 364, 500, 184);
  vertex("demo-api", two("API", "service"), s.backend, 40, 60, 148, 64, "group");
  vertex("demo-db", two("Store", "primary"), s.database, 312, 60, 148, 64, "group");
  vertex("demo-queue", two("Queue", "jobs"), s.messagebus, 1024 - 148 + 164, 424, 148, 64);
  edge("edge-strong", "edge-strong", s["edge-strong"], "demo-actor", "demo-api");
  edge("edge", "edge", s.edge, "demo-api", "demo-db", "group");
  edge("edge-async", "edge-async", s["edge-async"], "demo-db", "demo-queue");

  return `<mxfile host="app.diagrams.net">
  <diagram id="theme-${name}" name="${name}">
    <mxGraphModel dx="1200" dy="700" grid="0" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="0" pageScale="1" pageWidth="1240" pageHeight="600" background="${t.canvas}" math="0" shadow="0">
      <root>
        <mxCell id="0" />
        <mxCell id="1" parent="0" />
        ${cells.join("\n        ")}
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>
`;
}

// The same palette as a Mermaid sheet: frontmatter config for the canvas-level
// colours, one classDef per role, and a sample of each.
function mermaidSheet(name, t) {
  const cls = (role, [fill, stroke], more = "") =>
    `  classDef ${role} fill:${fill},stroke:${stroke},stroke-width:2px,color:${t.ink}${more}`;
  const classDefs = [
    ...Object.entries(t.roles).map(([role, pair]) => cls(role, pair)),
    cls("done", t.status.done),
    cls("now", t.status.now, ",stroke-width:4px,font-weight:bold"),
    cls("next", t.status.next),
    cls("later", t.status.later, `,stroke-dasharray:6 4,color:${t.muted}`),
    cls("lane", t.lane, `,color:${t.lane[2]},font-weight:bold`),
    cls("note", t.note, `,stroke-width:1px,color:${t.muted}`),
  ];
  const sample = (roles) =>
    roles.map((role) => `    ${role}("${role}"):::${role}`).join("\n");
  return `---
config:
  theme: base
  look: ${name === "sketch" ? "handDrawn" : "classic"}
  themeVariables:
    fontFamily: "${t.font}"
    fontSize: 14px
    background: "${t.canvas}"
    primaryColor: "${t.status.next[0]}"
    primaryTextColor: "${t.ink}"
    primaryBorderColor: "${t.status.next[1]}"
    lineColor: "${t.line}"
    textColor: "${t.muted}"
    clusterBkg: "${t.group[0]}"
    clusterBorder: "${t.group[1]}"
    titleColor: "${t.group[1]}"
    edgeLabelBackground: "${t.canvas}"
---
%% Theme: ${name}. ${t.about}
%% Canvas: ${t.canvas} (pass it to the renderer as the background colour).
flowchart LR
${classDefs.join("\n")}

  subgraph components ["Component roles"]
    direction TB
${sample(Object.keys(t.roles))}
  end
  subgraph status ["Status roles"]
    direction TB
${sample(["done", "now", "next", "later", "lane", "note"])}
  end
  users("Users"):::external
  subgraph group ["group: a boundary"]
    api("API"):::backend
    store("Store"):::database
  end
  queue("Queue"):::messagebus
  users ==>|edge-strong| api
  api -->|edge| store
  store -.->|edge-async| queue

  linkStyle 0 stroke:${t.strong},stroke-width:3px
  linkStyle 2 stroke:${t.async}
`;
}

mkdirSync(out, { recursive: true });
for (const [name, t] of Object.entries(themes)) {
  writeFileSync(join(out, `${name}.drawio`), sheet(name, t));
  writeFileSync(join(out, `${name}.mmd`), mermaidSheet(name, t));
  console.log(`wrote themes/${name}.drawio and themes/${name}.mmd`);
}
