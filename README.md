# EU AI Act readiness checklist

Apache-2.0 Open AI Compliance Auditor Evidence Matrix.

Sixty rows cover seven public frameworks: the EU AI Act, ISO/IEC 42001, DORA, NIS2, GDPR, UK GDPR, and HIPAA. Each row names a control id, the framework id, the article or clause, the obligation, the domain, the auditor artifact, an open schema, an audit question, related frameworks, and the official text URL.

A cross-map is a related framework in this matrix. It is not a claim that the duties are legally the same.

`open_schema_ref` is the nearest public Presencis schema that can carry machine-readable evidence beside the named artifact:

- AI-BOM, signed evidence, DPIA records, human-oversight procedures, and data-governance records use `https://presencis.com/schemas/ai-bom.schema.json`
- CBOM rows use `https://presencis.com/schemas/cbom.schema.json`
- VSBOM rows, risk-management records, incident logs, and vendor registers use `https://presencis.com/schemas/vsbom.schema.json`

The schema does not replace the legal record, and it does not check a signature.

UK GDPR uses the corpus tag `uk-gdpr`. That tag is on public question pages. It is not a row in the wave1 crosswalk `frameworks.json` snapshot (95 frameworks). See `data/source-frameworks.json`.

## Files

- `data/evidence-matrix.json`
- `data/evidence-matrix.csv`
- `CHECKLIST.md` is generated. Do not edit it by hand.

```bash
node scripts/build-matrix.mjs
node --test test/matrix.test.mjs
```

The test reads the sibling public wave1 tree and refuses to pass if that tree, or the public IP audit, is missing.

## Related public pages

- https://presencis.com/regulations/
- https://presencis.com/questions/
- https://github.com/Presencis-com/regulatory-crosswalks
- https://github.com/Presencis-com/regulatory-mcp
- https://github.com/Presencis-com/bom-schemas
