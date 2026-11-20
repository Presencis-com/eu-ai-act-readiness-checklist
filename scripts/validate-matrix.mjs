import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC_ROOT = join(ROOT, "..", "..", "..");

export const MATRIX_SCHEMA = "presencis-open-ai-compliance-evidence-matrix-v1";
export const MATRIX_TITLE = "Open AI Compliance Auditor Evidence Matrix";
export const FLAGSHIP_IDS = [
  "eu-ai-act",
  "iso-42001",
  "dora",
  "nis2",
  "gdpr",
  "uk-gdpr",
  "hipaa",
];
export const FRAMEWORKS_IN_CROSSWALK = FLAGSHIP_IDS.filter((id) => id !== "uk-gdpr");
export const ROW_KEYS = [
  "control_id",
  "framework_id",
  "article_ref",
  "obligation_title",
  "domain",
  "required_evidence_artifact",
  "open_schema_ref",
  "audit_question",
  "cross_mapped_frameworks",
  "canonical_url",
];
export const ARTIFACTS = {
  "AI-BOM": "https://presencis.com/schemas/ai-bom.schema.json",
  "CBOM": "https://presencis.com/schemas/cbom.schema.json",
  "VSBOM": "https://presencis.com/schemas/vsbom.schema.json",
  "Signed Evidence Receipt": "https://presencis.com/schemas/ai-bom.schema.json",
  "DPIA Record": "https://presencis.com/schemas/ai-bom.schema.json",
  "Risk Management Record": "https://presencis.com/schemas/vsbom.schema.json",
  "Incident Log": "https://presencis.com/schemas/vsbom.schema.json",
  "Human Oversight Procedure": "https://presencis.com/schemas/ai-bom.schema.json",
  "Data Governance & Provenance Record": "https://presencis.com/schemas/ai-bom.schema.json",
  "Vendor / Third-Party Register": "https://presencis.com/schemas/vsbom.schema.json",
};

export const PATHS = {
  root: ROOT,
  publicRoot: PUBLIC_ROOT,
  matrix: join(ROOT, "data", "evidence-matrix.json"),
  csv: join(ROOT, "data", "evidence-matrix.csv"),
  checklist: join(ROOT, "CHECKLIST.md"),
  sourceFrameworks: join(ROOT, "data", "source-frameworks.json"),
  frameworks: join(PUBLIC_ROOT, "wave1", "github", "regulatory-crosswalks", "data", "frameworks.json"),
  corpus: join(PUBLIC_ROOT, "wave1", "github", "regulatory-mcp", "data", "corpus-snapshot.json"),
  audit: join(PUBLIC_ROOT, "wave1", "scripts", "audit-public-ip.mjs"),
  huggingface: join(PUBLIC_ROOT, "wave2", "huggingface", "ai-compliance-evidence-matrix"),
  registry: join(PUBLIC_ROOT, "wave2", "registry-pr-staging"),
  launchPack: join(PUBLIC_ROOT, "wave2", "wave-c-launch-pack"),
};

const DOC_KEYS = ["schema", "title", "license", "rows"];

function fail(code, message) {
  const error = new Error(`${code}: ${message}`);
  error.code = code;
  throw error;
}

function sameKeys(value, expected, label) {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    fail("MALFORMED_ROW", `${label} is not an object`);
  }
  const got = Object.keys(value);
  if (got.length !== expected.length || expected.some((key) => !Object.hasOwn(value, key))) {
    fail("MALFORMED_ROW", `${label} keys must be exactly ${expected.join(",")}`);
  }
}

export function httpsUrl(value) {
  if (typeof value !== "string" || !/^https:\/\/\S+$/.test(value)) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname.includes(".");
  } catch {
    return false;
  }
}

export function auditPublicText(text, label) {
  const dir = mkdtempSync(join(tmpdir(), "matrix-audit-"));
  try {
    writeFileSync(join(dir, "cells.txt"), text, "utf8");
    const run = spawnSync(process.execPath, [PATHS.audit, dir], { encoding: "utf8" });
    if (run.error) fail("AUDIT_FAILED", `${label}: ${run.error.message}`);
    if (run.status === 0) return [];
    if (run.status === 1) return run.stdout.split("\n").filter(Boolean);
    fail("AUDIT_FAILED", `${label}: audit exit ${run.status}: ${run.stderr}`);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
  return [];
}

export function validateMatrix(doc) {
  sameKeys(doc, DOC_KEYS, "matrix");
  if (doc.schema !== MATRIX_SCHEMA) fail("MALFORMED_ROW", "schema is not the evidence matrix schema");
  if (doc.title !== MATRIX_TITLE) fail("MALFORMED_ROW", "title mismatch");
  if (doc.license !== "Apache-2.0") fail("MALFORMED_ROW", "license must be Apache-2.0");
  if (!Array.isArray(doc.rows) || doc.rows.length === 0) fail("MALFORMED_ROW", "rows must be a non-empty array");

  const seen = new Set();
  const blob = [];
  for (let index = 0; index < doc.rows.length; index += 1) {
    const row = doc.rows[index];
    const label = `row ${index}`;
    sameKeys(row, ROW_KEYS, label);
    if (typeof row.control_id !== "string" || !/^[A-Z][A-Z0-9-]*$/.test(row.control_id)) {
      fail("MALFORMED_ROW", `${label} control_id is not an uppercase id`);
    }
    if (row.control_id.startsWith("RU-") || row.control_id.includes("RU-")) {
      fail("RETIRED_ID", `${label} control_id uses a retired ru- id`);
    }
    if (seen.has(row.control_id)) fail("DUPLICATE_ID", `${label} duplicates ${row.control_id}`);
    seen.add(row.control_id);
    if (!FLAGSHIP_IDS.includes(row.framework_id)) {
      fail("FRAMEWORK_ID", `${label} framework_id ${row.framework_id} is not one of the seven flagship ids`);
    }
    if (typeof row.article_ref !== "string" || row.article_ref.trim().length < 3 || row.article_ref !== row.article_ref.trim()) {
      fail("MALFORMED_ROW", `${label} article_ref is empty or padded`);
    }
    if (typeof row.obligation_title !== "string" || row.obligation_title.trim().length < 8 || row.obligation_title !== row.obligation_title.trim()) {
      fail("MALFORMED_ROW", `${label} obligation_title is empty or padded`);
    }
    if (typeof row.domain !== "string" || !/^[a-z][a-z0-9-]*$/.test(row.domain)) {
      fail("MALFORMED_ROW", `${label} domain is not a slug`);
    }
    if (!Object.hasOwn(ARTIFACTS, row.required_evidence_artifact)) {
      fail("ARTIFACT", `${label} evidence artifact is not in the public auditor list`);
    }
    if (row.open_schema_ref !== ARTIFACTS[row.required_evidence_artifact]) {
      fail("SCHEMA_REF", `${label} open_schema_ref does not match the artifact`);
    }
    if (!httpsUrl(row.open_schema_ref) || !httpsUrl(row.canonical_url)) {
      fail("URL", `${label} requires https URLs`);
    }
    if (typeof row.audit_question !== "string" || !row.audit_question.endsWith("?") || row.audit_question.trim().length < 12) {
      fail("MALFORMED_ROW", `${label} audit_question must be a question`);
    }
    if (!Array.isArray(row.cross_mapped_frameworks)) fail("CROSS_MAP", `${label} cross_mapped_frameworks is not an array`);
    const cross = row.cross_mapped_frameworks;
    const sorted = [...cross].sort();
    if (cross.some((id, i) => id !== sorted[i])) fail("CROSS_MAP", `${label} cross_mapped_frameworks is not sorted`);
    const crossSeen = new Set();
    for (const id of cross) {
      if (!FLAGSHIP_IDS.includes(id)) fail("CROSS_MAP", `${label} cross-maps unknown id ${id}`);
      if (id === row.framework_id) fail("CROSS_MAP", `${label} cross-maps itself`);
      if (crossSeen.has(id)) fail("CROSS_MAP", `${label} repeats ${id}`);
      crossSeen.add(id);
    }
    blob.push(JSON.stringify(row));
  }
  const findings = auditPublicText(blob.join("\n"), "matrix rows");
  if (findings.length > 0) fail("BANNED_TERM", findings.slice(0, 5).join(" | "));
  return doc.rows;
}

export function renderCsv(rows) {
  const header = ROW_KEYS.join(",");
  const lines = rows.map((row) => ROW_KEYS.map((key) => csvField(row[key])).join(","));
  return `${header}\n${lines.join("\n")}\n`;
}

function csvField(value) {
  const text = Array.isArray(value) ? value.join("|") : String(value);
  if (/[",\n\r]/.test(text)) return `"${text.replaceAll('"', '""')}"`;
  return text;
}

const FRAMEWORK_HEADINGS = {
  "eu-ai-act": "EU AI Act",
  "iso-42001": "ISO/IEC 42001",
  dora: "DORA",
  nis2: "NIS2",
  gdpr: "GDPR",
  "uk-gdpr": "UK GDPR",
  hipaa: "HIPAA",
};

export function renderChecklist(doc) {
  const lines = [
    `# ${doc.title}`,
    "",
    "Apache-2.0. Generated from `data/evidence-matrix.json`. Do not edit by hand.",
    "",
    "Each row cites a public instrument and names an auditor artifact. A cross-map is a related framework in this matrix. It is not a claim of legal equivalence.",
    "",
    "`open_schema_ref` is the nearest public Presencis schema that can carry machine-readable evidence beside that artifact. The schema does not replace the legal record.",
    "",
    "UK GDPR rows use the corpus tag `uk-gdpr`. That tag is not a row in the wave1 crosswalk `frameworks.json` snapshot.",
    "",
  ];
  for (const frameworkId of FLAGSHIP_IDS) {
    const rows = doc.rows.filter((row) => row.framework_id === frameworkId);
    lines.push(`## ${FRAMEWORK_HEADINGS[frameworkId]}`, "");
    for (const row of rows) {
      lines.push(`### ${row.control_id} — ${row.article_ref}`, "");
      lines.push(`- Obligation: ${row.obligation_title}`);
      lines.push(`- Domain: ${row.domain}`);
      lines.push(`- Evidence artifact: ${row.required_evidence_artifact}`);
      lines.push(`- Open schema: ${row.open_schema_ref}`);
      lines.push(`- Cross-mapped frameworks: ${row.cross_mapped_frameworks.join(", ") || "(none)"}`);
      lines.push(`- Official text: ${row.canonical_url}`);
      lines.push(`- Audit question: ${row.audit_question}`);
      lines.push("");
    }
  }
  return `${lines.join("\n")}\n`;
}

export function readJson(path) {
  return JSON.parse(readFileSync(path, "utf8"));
}
