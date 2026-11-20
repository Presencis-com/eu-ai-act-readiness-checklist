import { writeFileSync } from "node:fs";

import { PATHS, readJson, renderChecklist, renderCsv, validateMatrix } from "./validate-matrix.mjs";

const doc = readJson(PATHS.matrix);
validateMatrix(doc);
writeFileSync(PATHS.csv, renderCsv(doc.rows));
writeFileSync(PATHS.checklist, renderChecklist(doc));
process.stdout.write(`wrote ${doc.rows.length} rows\n`);
