import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import {
  ARTIFACTS,
  FLAGSHIP_IDS,
  FRAMEWORKS_IN_CROSSWALK,
  MATRIX_SCHEMA,
  MATRIX_TITLE,
  PATHS,
  readJson,
  renderChecklist,
  renderCsv,
  validateMatrix,
} from "../scripts/validate-matrix.mjs";

function row(overrides = {}) {
  return {
    control_id: "EUAIA-ART-9",
    framework_id: "eu-ai-act",
    article_ref: "Article 9",
    obligation_title: "Keep a risk-management system for the high-risk AI system",
    domain: "risk-management",
    required_evidence_artifact: "Risk Management Record",
    open_schema_ref: ARTIFACTS["Risk Management Record"],
    audit_question: "Is the risk-management system documented for the whole life cycle?",
    cross_mapped_frameworks: ["dora", "iso-42001"],
    canonical_url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689",
    ...overrides,
  };
}

function doc(rows) {
  return {
    schema: MATRIX_SCHEMA,
    title: MATRIX_TITLE,
    license: "Apache-2.0",
    rows,
  };
}

test("malformed, duplicate, retired, and banned rows are rejected", () => {
  assert.throws(() => validateMatrix(doc([{ ...row(), extra: true }])), /MALFORMED_ROW/);
  assert.throws(() => validateMatrix(doc([row({ control_id: "" })])), /MALFORMED_ROW/);
  assert.throws(() => validateMatrix(doc([row({ control_id: "ru-152fz" })])), /MALFORMED_ROW|RETIRED_ID/);
  assert.throws(() => validateMatrix(doc([row({ control_id: "RU-152FZ" })])), /RETIRED_ID/);
  assert.throws(() => validateMatrix(doc([row(), row({ control_id: "EUAIA-ART-9" })])), /DUPLICATE_ID/);
  assert.throws(() => validateMatrix(doc([row({ framework_id: "ru-152fz" })])), /FRAMEWORK_ID/);
  assert.throws(() => validateMatrix(doc([row({ canonical_url: "http://example.com/law" })])), /URL/);
  assert.throws(() => validateMatrix(doc([row({ canonical_url: "https://example.com/law extra" })])), /URL/);
  assert.throws(() => validateMatrix(doc([row({ required_evidence_artifact: "Secret Score" })])), /ARTIFACT/);
  assert.throws(() => validateMatrix(doc([row({ open_schema_ref: "https://presencis.com/schemas/cbom.schema.json" })])), /SCHEMA_REF/);
  assert.throws(() => validateMatrix(doc([row({ cross_mapped_frameworks: ["iso-42001", "dora"] })])), /CROSS_MAP/);
  assert.throws(() => validateMatrix(doc([row({ cross_mapped_frameworks: ["eu-ai-act"] })])), /CROSS_MAP/);
  assert.throws(() => validateMatrix(doc([row({ audit_question: "not a question" })])), /MALFORMED_ROW/);
  const bannedTerm = ["seq", "uent"].join("");
  assert.throws(() => validateMatrix(doc([row({ obligation_title: `uses ${bannedTerm} in the record` })])), /BANNED_TERM/);
  assert.equal(validateMatrix(doc([row()])).length, 1);
});

test("committed matrix matches the seven frameworks, csv, and checklist", () => {
  const matrix = readJson(PATHS.matrix);
  const rows = validateMatrix(matrix);
  assert.ok(rows.length >= 45, `row count ${rows.length}`);
  assert.equal(new Set(rows.map((item) => item.control_id)).size, rows.length);
  for (const id of FLAGSHIP_IDS) {
    assert.ok(rows.some((item) => item.framework_id === id), id);
  }
  const blob = JSON.stringify(matrix);
  assert.equal(blob.includes("ru-"), false);
  assert.equal(readFileSync(PATHS.csv, "utf8"), renderCsv(rows));
  assert.equal(readFileSync(PATHS.checklist, "utf8"), renderChecklist(matrix));
  for (const item of rows) assert.ok(readFileSync(PATHS.checklist, "utf8").includes(item.control_id));

  const live = readJson(PATHS.frameworks);
  const liveIds = new Set(live.map((item) => item.id));
  assert.equal(liveIds.has("uk-gdpr"), false);
  for (const id of FRAMEWORKS_IN_CROSSWALK) assert.equal(liveIds.has(id), true, id);
  const expected = FRAMEWORKS_IN_CROSSWALK.map((id) => {
    const item = live.find((entry) => entry.id === id);
    return {
      id: item.id,
      name: item.name,
      officialName: item.officialName,
      canonicalUrl: item.canonicalUrl,
      officialText: item.officialText,
    };
  });
  const source = readJson(PATHS.sourceFrameworks);
  assert.deepEqual(source.fromFrameworksJson, expected);
  assert.equal(source.corpusOnly.id, "uk-gdpr");
  assert.equal(source.corpusOnly.inFrameworksJson, false);

  const corpus = readJson(PATHS.corpus);
  const tagged = corpus.questions.some((question) => (question.regulations || []).includes("uk-gdpr"));
  assert.equal(tagged, true);
  assert.equal(corpus.frameworks.some((item) => item.id === "uk-gdpr"), false);
});
