import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ts = require("typescript");

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC_DIR = path.join(ROOT, "src");
const PUBLIC_DIR = path.join(ROOT, "public");

/**
 * Compiles and evaluates a local TS data module inside an isolated CJS sandbox
 * with minimal stub support for internal relative/alias data imports.
 */
function loadTsDataModule(relPath) {
  const fullPath = path.join(ROOT, relPath);
  const source = fs.readFileSync(fullPath, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
    fileName: fullPath,
  });

  const mod = { exports: {} };
  const context = {
    module: mod,
    exports: mod.exports,
    require: (id) => {
      if (id.startsWith("./types")) return {};
      throw new Error(`Unexpected runtime import "${id}" inside ${relPath}`);
    },
  };
  vm.runInNewContext(outputText, context, { filename: fullPath });
  return mod.exports;
}

function collectFiles(dir, exts) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(full, exts));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      results.push(full);
    }
  }
  return results;
}

const errors = [];
const ok = [];

function assert(condition, message) {
  if (!condition) {
    errors.push(message);
  }
}

const { PROJECTS, SHOWCASE_PROJECTS, FEATURED_PROJECTS, HIDDEN_PROJECTS } = loadTsDataModule("src/data/projects.ts");
const { JOURNEY_MILESTONES } = loadTsDataModule("src/data/journey.ts");
const { EXPERIENCE_CARDS } = loadTsDataModule("src/data/experience.ts");
const { FEATURED_CREDENTIALS } = loadTsDataModule("src/data/credentials.ts");

// 1. Unique IDs, slugs, routes, repository URLs & canonical shape
const seenIds = new Set();
const seenRoutes = new Set();
const seenRepos = new Set();
const projectById = new Map();

for (const proj of PROJECTS) {
  assert(Boolean(proj.id), "Project missing id");
  assert(!seenIds.has(proj.id), `Duplicate project id: ${proj.id}`);
  seenIds.add(proj.id);
  projectById.set(proj.id, proj);

  assert(Boolean(proj.displayName), `${proj.id}: missing displayName`);
  assert(Boolean(proj.shortLabel), `${proj.id}: missing shortLabel`);
  assert(Boolean(proj.repositoryName), `${proj.id}: missing repositoryName`);
  assert(Boolean(proj.repositoryUrl), `${proj.id}: missing repositoryUrl`);
  assert(Boolean(proj.category), `${proj.id}: missing category`);
  assert(Boolean(proj.shortDescription), `${proj.id}: missing shortDescription`);
  assert(Boolean(proj.status), `${proj.id}: missing status`);

  assert(proj.slug === proj.id, `${proj.id}: slug "${proj.slug}" must match canonical id`);
  assert(proj.route === `/${proj.id}`, `${proj.id}: route "${proj.route}" must equal "/${proj.id}"`);
  assert(!seenRoutes.has(proj.route), `Duplicate canonical route: ${proj.route}`);
  seenRoutes.add(proj.route);

  const expectedRepoUrl = `https://github.com/Chandradeep05/${proj.repositoryName}`;
  assert(
    proj.repositoryUrl === expectedRepoUrl && proj.repoUrl === expectedRepoUrl,
    `${proj.id}: repositoryUrl "${proj.repositoryUrl}" does not match "${expectedRepoUrl}"`
  );
  assert(!seenRepos.has(proj.repositoryUrl), `Duplicate repositoryUrl: ${proj.repositoryUrl}`);
  seenRepos.add(proj.repositoryUrl);

  // Explicit repository vs display name boundary check
  if (proj.id === "anvaya") {
    assert(proj.displayName === "Anvaya", `Anvaya displayName must be "Anvaya", found "${proj.displayName}"`);
    assert(proj.repositoryName === "astra-graph", `Anvaya repositoryName must be "astra-graph"`);
  }
  if (proj.displayName.toLowerCase().includes("astra-graph")) {
    errors.push(`${proj.id}: public displayName must never use repository slug Astra-Graph ("${proj.displayName}")`);
  }

  // Cover image & screenshots exist in public/
  if (proj.coverImage) {
    const assetPath = path.join(PUBLIC_DIR, proj.coverImage.replace(/^\//, ""));
    assert(fs.existsSync(assetPath), `${proj.id}: coverImage missing on disk: ${proj.coverImage}`);
  }
  for (const shot of proj.screenshots || []) {
    if (!shot.isPlaceholder) {
      const assetPath = path.join(PUBLIC_DIR, shot.src.replace(/^\//, ""));
      assert(fs.existsSync(assetPath), `${proj.id}: screenshot missing on disk: ${shot.src}`);
    }
  }

  // Case study route implementation & canonical binding check
  if (proj.hasFullCaseStudy) {
    const routeFile = path.join(SRC_DIR, "app", proj.id, "page.tsx");
    assert(fs.existsSync(routeFile), `${proj.id}: hasFullCaseStudy=true but missing route file src/app/${proj.id}/page.tsx`);
    if (fs.existsSync(routeFile)) {
      const routeSource = fs.readFileSync(routeFile, "utf8");
      assert(
        routeSource.includes(`getProjectById("${proj.id}")`),
        `src/app/${proj.id}/page.tsx must resolve canonical project via getProjectById("${proj.id}")`
      );
      assert(
        routeSource.includes(`getNextShowcaseProject("${proj.id}")`),
        `src/app/${proj.id}/page.tsx must resolve Next Case Study via getNextShowcaseProject("${proj.id}")`
      );
      assert(
        routeSource.includes(`buildProjectMetadata("${proj.id}"`),
        `src/app/${proj.id}/page.tsx must build metadata via buildProjectMetadata("${proj.id}"...)`
      );
    }
  } else {
    const fallbackFile = path.join(SRC_DIR, "app", "[slug]", "page.tsx");
    assert(fs.existsSync(fallbackFile), `${proj.id}: missing dynamic fallback src/app/[slug]/page.tsx`);
  }
}

ok.push(`Validated ${SHOWCASE_PROJECTS.length} canonical showcase projects (${Array.from(seenRoutes).join(", ")})`);

// 2. Showcase ordering sequential 1..N & central case-study visibility governance
const orders = SHOWCASE_PROJECTS.map((p) => p.showcaseOrder).join(",");
assert(orders === "1,2,3,4,5,6", `Expected showcaseOrder 1..6, got "${orders}"`);

const featuredIds = FEATURED_PROJECTS.map((p) => p.id).join(",");
assert(
  featuredIds === "arth,astra-os,instant-mechanic",
  `FEATURED_PROJECTS must be strictly "arth,astra-os,instant-mechanic", got "${featuredIds}"`
);

const hiddenIds = HIDDEN_PROJECTS.map((p) => p.id).join(",");
assert(
  hiddenIds === "anvaya,flyrank,innovahub",
  `HIDDEN_PROJECTS must be strictly "anvaya,flyrank,innovahub", got "${hiddenIds}"`
);

for (const hiddenProj of HIDDEN_PROJECTS) {
  const pageFile = path.join(SRC_DIR, "app", hiddenProj.id, "page.tsx");
  const dataFile = path.join(SRC_DIR, "data", `${hiddenProj.id}.ts`);
  assert(fs.existsSync(pageFile), `Hidden case study ${hiddenProj.id} lost route file src/app/${hiddenProj.id}/page.tsx`);
  assert(fs.existsSync(dataFile), `Hidden case study ${hiddenProj.id} lost data file src/data/${hiddenProj.id}.ts`);
}

const sitemapSrc = fs.readFileSync(path.join(SRC_DIR, "app", "sitemap.ts"), "utf8");
assert(
  sitemapSrc.includes("FEATURED_PROJECTS") && !sitemapSrc.includes("SHOWCASE_PROJECTS"),
  "src/app/sitemap.ts must emit FEATURED_PROJECTS only and exclude hidden routes"
);

const publicSurfaceFiles = [
  "app/page.tsx",
  "components/chrome/Navbar.tsx",
  "components/sections/HeroSection.tsx",
  "components/sections/AboutJourneySection.tsx",
  "components/sections/ProjectsShowcase.tsx",
  "components/sections/ExperienceSection.tsx",
  "components/sections/CredentialsSection.tsx",
  "components/sections/ContactSection.tsx",
];
for (const relSurface of publicSurfaceFiles) {
  const fullSurface = path.join(SRC_DIR, relSurface);
  const content = fs.readFileSync(fullSurface, "utf8");
  for (const hiddenProj of HIDDEN_PROJECTS) {
    assert(
      !new RegExp(`href=["'\`]\\/${hiddenProj.id}(?:["'\`#])`).test(content),
      `src/${relSurface}: contains hardcoded href to hidden route "/${hiddenProj.id}"`
    );
  }
}

assert(
  Array.isArray(FEATURED_CREDENTIALS) && FEATURED_CREDENTIALS.length === 6,
  `Expected strictly 6 featured credentials, found ${FEATURED_CREDENTIALS?.length}`
);
const expectedCredIds = [
  "ia-advanced-level",
  "wemakedevs-graph-hacks",
  "agnirva-ai-internship",
  "anthropic-ai-fluency",
  "anthropic-intro-mcp",
  "ibm-intro-rag",
];
assert(
  FEATURED_CREDENTIALS.map((c) => c.id).join(",") === expectedCredIds.join(","),
  `Featured credential IDs/order must be ${expectedCredIds.join(",")}`
);
for (const cred of FEATURED_CREDENTIALS) {
  assert(Boolean(cred.issuer) && Boolean(cred.title) && Boolean(cred.previewSrc), `Credential missing required fields: ${cred.id}`);
  const assetPath = path.join(PUBLIC_DIR, cred.previewSrc.replace(/^\//, ""));
  assert(fs.existsSync(assetPath), `Credential ${cred.id}: previewSrc missing on disk: ${cred.previewSrc}`);
}
const credSerialized = JSON.stringify(FEATURED_CREDENTIALS);
assert(
  !/Claude Code 101|Claude Code in Action|Cowork|Ethical Considerations|Foundation Level|Re-?skilling|Spoken Tutorial|Innovation Showcase|Xen-O-Thon|Chess/i.test(credSerialized),
  "credentials.ts contains an excluded credential title"
);
ok.push(
  `Verified central visibility config: 3 featured (${featuredIds}), 3 hidden preserved (${hiddenIds}), sitemap exclusion, & ${FEATURED_CREDENTIALS.length} credential assets`
);

// 3. Journey milestones 1..8 consistency
const seenJourneyIds = new Set();
for (const m of JOURNEY_MILESTONES) {
  assert(!seenJourneyIds.has(m.id), `Duplicate journey id: ${m.id}`);
  seenJourneyIds.add(m.id);
  assert(
    !m.displayName.toLowerCase().includes("astra-graph") && !m.title.toLowerCase().includes("astra-graph"),
    `Journey step 0${m.order}: public name must not use Astra-Graph ("${m.title}")`
  );
  if (m.caseStudyId) {
    const target = projectById.get(m.caseStudyId);
    assert(Boolean(target), `Journey step 0${m.order}: unknown caseStudyId "${m.caseStudyId}"`);
    if (target) {
      assert(
        m.repositoryUrl === target.repositoryUrl,
        `Journey step 0${m.order}: repo mismatch (${m.repositoryUrl} vs ${target.repositoryUrl})`
      );
      assert(
        m.displayName === target.displayName,
        `Journey step 0${m.order}: displayName "${m.displayName}" should match canonical "${target.displayName}"`
      );
    }
  }
}
ok.push(`Validated ${JOURNEY_MILESTONES.length} journey milestones aligned to canonical project IDs & repo URLs`);

// 4. Experience cards validation (strict 4-card contract, zero Xen-O-Thon / conflation)
assert(Array.isArray(EXPERIENCE_CARDS) && EXPERIENCE_CARDS.length === 4, `Expected exactly 4 experience cards, found ${EXPERIENCE_CARDS?.length}`);
const expectedExpIds = ["supanova-labs", "iic-leadership", "iic-backend", "flyrank-ai"];
assert(
  EXPERIENCE_CARDS.map((c) => c.id).join(",") === expectedExpIds.join(","),
  `Experience card order/ids must be ${expectedExpIds.join(", ")}`
);
for (const card of EXPERIENCE_CARDS) {
  if (card.caseStudyId) {
    assert(projectById.has(card.caseStudyId), `Experience card ${card.id}: invalid caseStudyId "${card.caseStudyId}"`);
  }
}
const leadershipCard = EXPERIENCE_CARDS.find((c) => c.id === "iic-leadership");
assert(!leadershipCard?.technologies?.length, "iic-leadership card must not render a technical stack");
const supanovaCard = EXPERIENCE_CARDS.find((c) => c.id === "supanova-labs");
assert(supanovaCard?.structuredContributions?.length === 6, "supanova-labs card must retain all 6 approved technical contributions");
const expSerialized = JSON.stringify(EXPERIENCE_CARDS);
assert(!/xen-o-thon|sub-core|300\+|eb-job-setup|echobend/i.test(expSerialized), "experience.ts contains excluded Xen-O-Thon, Sub-Core, 300+, or internal identifier claims");
ok.push(`Validated ${EXPERIENCE_CARDS.length} experience cards in canonical order & exclusion compliance`);

// 5. Scan src/ for stale project routes or repository names used as public titles
const allSrcFiles = collectFiles(SRC_DIR, [".ts", ".tsx"]);
const staleLinkPattern = /href=["'`]\/(astra-graph)(?:["'`#])/g;
const staleSlugLookup = /slug\s*===?\s*["']astra-graph["']/g;
const forbiddenPublicTitle = /"Astra-Graph\s*\(ANVAYA\)"|"astra-graph"\s*:\s*"Astra-Graph"|\/images\/placeholder-(?:astra-graph|instant-mechanic)/g;

for (const file of allSrcFiles) {
  const rel = path.relative(ROOT, file).replace(/\\/g, "/");
  const content = fs.readFileSync(file, "utf8");

  if (staleLinkPattern.test(content)) {
    errors.push(`${rel}: contains stale internal href "/astra-graph" (must use canonical "/anvaya")`);
  }
  if (staleSlugLookup.test(content)) {
    errors.push(`${rel}: compares slug to "astra-graph" instead of canonical id "anvaya"`);
  }
  if (forbiddenPublicTitle.test(content)) {
    errors.push(`${rel}: contains stale "Astra-Graph" public title/tab label or retired placeholder path`);
  }
}
ok.push(`Scanned ${allSrcFiles.length} source files for stale routes & repository-as-title leakage`);

// 6. Enforce InnovaHub vs IIC-GTBIT factual separation across InnovaHub modules
const innovahubFiles = [
  path.join(SRC_DIR, "data", "innovahub.ts"),
  path.join(SRC_DIR, "app", "innovahub", "page.tsx"),
  ...collectFiles(path.join(SRC_DIR, "components", "case-study", "innovahub"), [".ts", ".tsx"]),
];
const forbiddenInnovaHubPatterns = [
  /IIC-GTBIT/i,
  /iic-website-delta/i,
  /150\+\s*cert/i,
  /200\+\s*innovator/i,
  /Cloudinary/i,
  /Multer/i,
  /Helmet/i,
];
for (const file of innovahubFiles) {
  const rel = path.relative(ROOT, file).replace(/\\/g, "/");
  const content = fs.readFileSync(file, "utf8");
  for (const pat of forbiddenInnovaHubPatterns) {
    if (pat.test(content)) {
      errors.push(`${rel}: matches excluded IIC-GTBIT/unverified InnovaHub pattern ${pat}`);
    }
  }
}
const ihProj = projectById.get("innovahub");
if (ihProj) {
  assert(
    !JSON.stringify(ihProj).match(/IIC-GTBIT|150\+ cert|200\+ innovator|Cloudinary|TypeScript/i),
    "projects.ts (innovahub): contains conflated IIC-GTBIT or TypeScript claims"
  );
}
ok.push("Verified InnovaHub factual separation from IIC-GTBIT & unverified adoption metrics");

if (errors.length > 0) {
  console.error("\n[project-consistency] FAILED:\n" + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}

console.log("[project-consistency] PASSED:");
for (const line of ok) {
  console.log(`  - ${line}`);
}
