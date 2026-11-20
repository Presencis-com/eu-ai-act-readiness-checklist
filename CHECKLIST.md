# Open AI Compliance Auditor Evidence Matrix

Apache-2.0. Generated from `data/evidence-matrix.json`. Do not edit by hand.

Each row cites a public instrument and names an auditor artifact. A cross-map is a related framework in this matrix. It is not a claim of legal equivalence.

`open_schema_ref` is the nearest public Presencis schema that can carry machine-readable evidence beside that artifact. The schema does not replace the legal record.

UK GDPR rows use the corpus tag `uk-gdpr`. That tag is not a row in the wave1 crosswalk `frameworks.json` snapshot.

## EU AI Act

### EUAIA-ART-9 — Article 9

- Obligation: Keep a risk-management system for the whole life cycle of a high-risk AI system
- Domain: risk-management
- Evidence artifact: Risk Management Record
- Open schema: https://presencis.com/schemas/vsbom.schema.json
- Cross-mapped frameworks: dora, iso-42001, nis2
- Official text: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689
- Audit question: Is there a documented risk-management system that identifies, estimates, and treats risk for the high-risk AI system across its life cycle?

### EUAIA-ART-10 — Article 10

- Obligation: Govern training, validation, and testing data for high-risk AI systems
- Domain: data-governance
- Evidence artifact: Data Governance & Provenance Record
- Open schema: https://presencis.com/schemas/ai-bom.schema.json
- Cross-mapped frameworks: gdpr, iso-42001, uk-gdpr
- Official text: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689
- Audit question: Can the provider show the origin, preparation, and known gaps of the data used to train, validate, and test the high-risk AI system?

### EUAIA-ART-11 — Article 11

- Obligation: Draw up technical documentation before the high-risk AI system is placed on the market
- Domain: technical-documentation
- Evidence artifact: AI-BOM
- Open schema: https://presencis.com/schemas/ai-bom.schema.json
- Cross-mapped frameworks: iso-42001
- Official text: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689
- Audit question: Does the technical documentation describe the system, its purpose, and the evidence a conformity assessment needs?

### EUAIA-ART-12 — Article 12

- Obligation: Keep automatic logs over the lifetime of the high-risk AI system
- Domain: logging
- Evidence artifact: Signed Evidence Receipt
- Open schema: https://presencis.com/schemas/ai-bom.schema.json
- Cross-mapped frameworks: dora, nis2
- Official text: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689
- Audit question: Are automatic logs retained for the period the regulation requires, and can an auditor trace a logged event to the system?

### EUAIA-ART-13 — Article 13

- Obligation: Give deployers the information they need to interpret the high-risk AI system
- Domain: transparency
- Evidence artifact: AI-BOM
- Open schema: https://presencis.com/schemas/ai-bom.schema.json
- Cross-mapped frameworks: gdpr
- Official text: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689
- Audit question: Do deployers receive instructions that state the intended purpose, the level of accuracy, and the circumstances that can affect performance?

### EUAIA-ART-14 — Article 14

- Obligation: Design the high-risk AI system so a natural person can oversee it
- Domain: human-oversight
- Evidence artifact: Human Oversight Procedure
- Open schema: https://presencis.com/schemas/ai-bom.schema.json
- Cross-mapped frameworks: iso-42001
- Official text: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689
- Audit question: Can a named person understand the system, decide not to use it, and intervene or stop it?

### EUAIA-ART-15 — Article 15

- Obligation: Reach an appropriate level of accuracy, robustness, and cybersecurity
- Domain: cybersecurity
- Evidence artifact: CBOM
- Open schema: https://presencis.com/schemas/cbom.schema.json
- Cross-mapped frameworks: dora, hipaa, nis2
- Official text: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689
- Audit question: Is there evidence of the stated accuracy, of resilience to errors and attempts to alter use, and of cybersecurity controls?

### EUAIA-ART-17 — Article 17

- Obligation: Operate a quality management system for high-risk AI systems
- Domain: quality-management
- Evidence artifact: VSBOM
- Open schema: https://presencis.com/schemas/vsbom.schema.json
- Cross-mapped frameworks: iso-42001
- Official text: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689
- Audit question: Does the provider keep a quality management system covering design, testing, data, record-keeping, and post-market monitoring?

### EUAIA-ART-26 — Article 26

- Obligation: Use high-risk AI systems according to the instructions and assign human oversight
- Domain: human-oversight
- Evidence artifact: Human Oversight Procedure
- Open schema: https://presencis.com/schemas/ai-bom.schema.json
- Cross-mapped frameworks: gdpr, iso-42001
- Official text: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689
- Audit question: Has the deployer assigned oversight, followed the instructions, and monitored operation?

### EUAIA-ART-27 — Article 27

- Obligation: Assess the impact on fundamental rights before deploying a listed high-risk AI system
- Domain: privacy
- Evidence artifact: DPIA Record
- Open schema: https://presencis.com/schemas/ai-bom.schema.json
- Cross-mapped frameworks: gdpr, uk-gdpr
- Official text: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689
- Audit question: Was a fundamental-rights impact assessment completed before deployment, and is the record available to the authority?

### EUAIA-ART-49 — Article 49

- Obligation: Register the high-risk AI system in the EU database before it is put into service
- Domain: conformity
- Evidence artifact: AI-BOM
- Open schema: https://presencis.com/schemas/ai-bom.schema.json
- Cross-mapped frameworks: iso-42001
- Official text: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689
- Audit question: Is the system registered in the EU database with the information Article 49 requires?

### EUAIA-ART-72 — Article 72

- Obligation: Run a post-market monitoring system in proportion to the nature of the AI system
- Domain: post-market
- Evidence artifact: Risk Management Record
- Open schema: https://presencis.com/schemas/vsbom.schema.json
- Cross-mapped frameworks: dora, iso-42001
- Official text: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689
- Audit question: Is there a post-market monitoring plan and a record of what it collected after the system was placed on the market?

### EUAIA-ART-73 — Article 73

- Obligation: Report serious incidents to the market surveillance authority
- Domain: incident-response
- Evidence artifact: Incident Log
- Open schema: https://presencis.com/schemas/vsbom.schema.json
- Cross-mapped frameworks: dora, gdpr, nis2
- Official text: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689
- Audit question: Is there a log of serious incidents and evidence they were reported within the Article 73 deadline?

## ISO/IEC 42001

### ISO42001-4-4 — Clause 4.4

- Obligation: Establish, implement, maintain, and continually improve an AI management system
- Domain: quality-management
- Evidence artifact: VSBOM
- Open schema: https://presencis.com/schemas/vsbom.schema.json
- Cross-mapped frameworks: eu-ai-act
- Official text: https://www.iso.org/standard/81230.html
- Audit question: Is the AI management system defined, in operation, and reviewed as a management system rather than a one-off document?

### ISO42001-5-2 — Clause 5.2

- Obligation: Adopt an AI policy that fits the purpose of the organisation
- Domain: risk-management
- Evidence artifact: Risk Management Record
- Open schema: https://presencis.com/schemas/vsbom.schema.json
- Cross-mapped frameworks: eu-ai-act, nis2
- Official text: https://www.iso.org/standard/81230.html
- Audit question: Is there an approved AI policy, and is it available to the people who must follow it?

### ISO42001-6-1-2 — Clause 6.1.2

- Obligation: Assess AI risk with a defined method and keep the results
- Domain: risk-management
- Evidence artifact: Risk Management Record
- Open schema: https://presencis.com/schemas/vsbom.schema.json
- Cross-mapped frameworks: dora, eu-ai-act, nis2
- Official text: https://www.iso.org/standard/81230.html
- Audit question: Does the organisation keep an AI risk assessment that records the method, the risks found, and the owner of each risk?

### ISO42001-6-1-3 — Clause 6.1.3

- Obligation: Select AI risk treatment and record the residual risk
- Domain: risk-management
- Evidence artifact: Risk Management Record
- Open schema: https://presencis.com/schemas/vsbom.schema.json
- Cross-mapped frameworks: dora, eu-ai-act
- Official text: https://www.iso.org/standard/81230.html
- Audit question: Is there a risk-treatment record that states the chosen treatment and the residual risk that remains?

### ISO42001-9-1 — Clause 9.1

- Obligation: Monitor, measure, analyse, and evaluate the AI management system
- Domain: post-market
- Evidence artifact: Signed Evidence Receipt
- Open schema: https://presencis.com/schemas/ai-bom.schema.json
- Cross-mapped frameworks: dora, eu-ai-act
- Official text: https://www.iso.org/standard/81230.html
- Audit question: Which measurements show the AI management system is working, and where is the record of that evaluation?

### ISO42001-A-7 — Annex A.7

- Obligation: Govern data used by AI systems
- Domain: data-governance
- Evidence artifact: Data Governance & Provenance Record
- Open schema: https://presencis.com/schemas/ai-bom.schema.json
- Cross-mapped frameworks: eu-ai-act, gdpr, uk-gdpr
- Official text: https://www.iso.org/standard/81230.html
- Audit question: Can the organisation show where AI-system data came from, how it was prepared, and which quality checks were applied?

### ISO42001-A-10 — Annex A.10

- Obligation: Manage third-party and customer relationships that affect AI systems
- Domain: vendor-management
- Evidence artifact: Vendor / Third-Party Register
- Open schema: https://presencis.com/schemas/vsbom.schema.json
- Cross-mapped frameworks: dora, gdpr, nis2
- Official text: https://www.iso.org/standard/81230.html
- Audit question: Is there a register of third parties and customers whose role affects the AI system, with the responsibilities of each?

## DORA

### DORA-ART-6 — Article 6

- Obligation: Keep an ICT risk-management framework that is sound, documented, and reviewed
- Domain: risk-management
- Evidence artifact: Risk Management Record
- Open schema: https://presencis.com/schemas/vsbom.schema.json
- Cross-mapped frameworks: eu-ai-act, iso-42001, nis2
- Official text: https://eur-lex.europa.eu/eli/reg/2022/2554/oj
- Audit question: Does the financial entity keep a documented ICT risk-management framework and review it?

### DORA-ART-8 — Article 8

- Obligation: Identify ICT-supported functions, information assets, and dependencies
- Domain: technical-documentation
- Evidence artifact: VSBOM
- Open schema: https://presencis.com/schemas/vsbom.schema.json
- Cross-mapped frameworks: nis2
- Official text: https://eur-lex.europa.eu/eli/reg/2022/2554/oj
- Audit question: Is there an inventory of ICT assets and dependencies that support critical or important functions?

### DORA-ART-9 — Article 9

- Obligation: Protect ICT systems with prevention controls, including encryption where appropriate
- Domain: cybersecurity
- Evidence artifact: CBOM
- Open schema: https://presencis.com/schemas/cbom.schema.json
- Cross-mapped frameworks: eu-ai-act, hipaa, nis2
- Official text: https://eur-lex.europa.eu/eli/reg/2022/2554/oj
- Audit question: Which prevention controls protect ICT systems, and is the cryptography in use recorded?

### DORA-ART-10 — Article 10

- Obligation: Detect anomalous activities with mechanisms that are promptly activated
- Domain: incident-response
- Evidence artifact: Incident Log
- Open schema: https://presencis.com/schemas/vsbom.schema.json
- Cross-mapped frameworks: nis2
- Official text: https://eur-lex.europa.eu/eli/reg/2022/2554/oj
- Audit question: What detects anomalous ICT activity, and where are the detection events recorded?

### DORA-ART-11 — Article 11

- Obligation: Respond to and recover from ICT-related incidents with documented plans
- Domain: incident-response
- Evidence artifact: Incident Log
- Open schema: https://presencis.com/schemas/vsbom.schema.json
- Cross-mapped frameworks: hipaa, nis2
- Official text: https://eur-lex.europa.eu/eli/reg/2022/2554/oj
- Audit question: Are ICT incident response and recovery plans documented, and is there a record of the last time they were used or tested?

### DORA-ART-17 — Article 17

- Obligation: Define an ICT-related incident management process
- Domain: incident-response
- Evidence artifact: Incident Log
- Open schema: https://presencis.com/schemas/vsbom.schema.json
- Cross-mapped frameworks: eu-ai-act, gdpr, nis2
- Official text: https://eur-lex.europa.eu/eli/reg/2022/2554/oj
- Audit question: Is the ICT incident management process written down, including roles, severity, and evidence retained for each incident?

### DORA-ART-18 — Article 18

- Obligation: Classify ICT-related incidents and cyber threats
- Domain: incident-response
- Evidence artifact: Incident Log
- Open schema: https://presencis.com/schemas/vsbom.schema.json
- Cross-mapped frameworks: nis2
- Official text: https://eur-lex.europa.eu/eli/reg/2022/2554/oj
- Audit question: Does each recorded ICT incident carry a classification consistent with Article 18?

### DORA-ART-19 — Article 19

- Obligation: Report major ICT-related incidents to the competent authority
- Domain: incident-response
- Evidence artifact: Incident Log
- Open schema: https://presencis.com/schemas/vsbom.schema.json
- Cross-mapped frameworks: eu-ai-act, gdpr, nis2
- Official text: https://eur-lex.europa.eu/eli/reg/2022/2554/oj
- Audit question: Is there evidence that major ICT-related incidents were reported to the competent authority?

### DORA-ART-28 — Article 28

- Obligation: Manage ICT third-party risk, including critical or important functions
- Domain: vendor-management
- Evidence artifact: Vendor / Third-Party Register
- Open schema: https://presencis.com/schemas/vsbom.schema.json
- Cross-mapped frameworks: gdpr, iso-42001, nis2
- Official text: https://eur-lex.europa.eu/eli/reg/2022/2554/oj
- Audit question: Is every ICT third-party provider that supports a critical or important function on a register with a risk assessment?

### DORA-ART-30 — Article 30

- Obligation: Put the key contractual provisions in writing with ICT third-party providers
- Domain: vendor-management
- Evidence artifact: Vendor / Third-Party Register
- Open schema: https://presencis.com/schemas/vsbom.schema.json
- Cross-mapped frameworks: gdpr, hipaa, uk-gdpr
- Official text: https://eur-lex.europa.eu/eli/reg/2022/2554/oj
- Audit question: Do contracts with ICT third-party providers include the Article 30 provisions, including audit, exit, and incident cooperation?

## NIS2

### NIS2-ART-20 — Article 20

- Obligation: Make management bodies approve and oversee cybersecurity risk-management measures
- Domain: risk-management
- Evidence artifact: Risk Management Record
- Open schema: https://presencis.com/schemas/vsbom.schema.json
- Cross-mapped frameworks: dora, iso-42001
- Official text: https://eur-lex.europa.eu/eli/dir/2022/2555/oj
- Audit question: Did the management body approve the cybersecurity risk-management measures, and is that approval recorded?

### NIS2-ART-21-2-A — Article 21(2)(a)

- Obligation: Adopt policies on risk analysis and information-system security
- Domain: risk-management
- Evidence artifact: Risk Management Record
- Open schema: https://presencis.com/schemas/vsbom.schema.json
- Cross-mapped frameworks: dora, eu-ai-act, iso-42001
- Official text: https://eur-lex.europa.eu/eli/dir/2022/2555/oj
- Audit question: Are risk-analysis and information-system security policies approved and in force?

### NIS2-ART-21-2-B — Article 21(2)(b)

- Obligation: Handle incidents
- Domain: incident-response
- Evidence artifact: Incident Log
- Open schema: https://presencis.com/schemas/vsbom.schema.json
- Cross-mapped frameworks: dora, gdpr
- Official text: https://eur-lex.europa.eu/eli/dir/2022/2555/oj
- Audit question: Is there an incident-handling procedure and a log of incidents that used it?

### NIS2-ART-21-2-D — Article 21(2)(d)

- Obligation: Secure the supply chain, including the relationship with direct suppliers and service providers
- Domain: vendor-management
- Evidence artifact: Vendor / Third-Party Register
- Open schema: https://presencis.com/schemas/vsbom.schema.json
- Cross-mapped frameworks: dora, iso-42001
- Official text: https://eur-lex.europa.eu/eli/dir/2022/2555/oj
- Audit question: Does the supplier register cover direct suppliers and service providers that affect the security of network and information systems?

### NIS2-ART-21-2-E — Article 21(2)(e)

- Obligation: Secure acquisition, development, and maintenance, including vulnerability handling
- Domain: quality-management
- Evidence artifact: VSBOM
- Open schema: https://presencis.com/schemas/vsbom.schema.json
- Cross-mapped frameworks: dora
- Official text: https://eur-lex.europa.eu/eli/dir/2022/2555/oj
- Audit question: Is there a record of how software and systems are acquired, developed, and maintained, including vulnerability handling?

### NIS2-ART-21-2-H — Article 21(2)(h)

- Obligation: Set policies for cryptography and encryption
- Domain: cybersecurity
- Evidence artifact: CBOM
- Open schema: https://presencis.com/schemas/cbom.schema.json
- Cross-mapped frameworks: dora, gdpr, hipaa
- Official text: https://eur-lex.europa.eu/eli/dir/2022/2555/oj
- Audit question: Is the cryptography in use listed, and does a written policy say where encryption is required?

### NIS2-ART-23 — Article 23

- Obligation: Report significant incidents to the competent authority or CSIRT
- Domain: incident-response
- Evidence artifact: Incident Log
- Open schema: https://presencis.com/schemas/vsbom.schema.json
- Cross-mapped frameworks: dora, eu-ai-act, gdpr
- Official text: https://eur-lex.europa.eu/eli/dir/2022/2555/oj
- Audit question: For each significant incident, is there a record of the early warning, the incident notification, and the final report?

## GDPR

### GDPR-ART-5 — Article 5

- Obligation: Process personal data lawfully, fairly, transparently, and only for stated purposes
- Domain: data-governance
- Evidence artifact: Data Governance & Provenance Record
- Open schema: https://presencis.com/schemas/ai-bom.schema.json
- Cross-mapped frameworks: eu-ai-act, uk-gdpr
- Official text: https://eur-lex.europa.eu/eli/reg/2016/679/oj
- Audit question: For personal data used by the AI system, are the purpose, the lawful condition, and the retention decision recorded?

### GDPR-ART-25 — Article 25

- Obligation: Apply data protection by design and by default
- Domain: privacy
- Evidence artifact: Data Governance & Provenance Record
- Open schema: https://presencis.com/schemas/ai-bom.schema.json
- Cross-mapped frameworks: eu-ai-act, uk-gdpr
- Official text: https://eur-lex.europa.eu/eli/reg/2016/679/oj
- Audit question: What design choices limit the personal data processed, and where is that decision recorded?

### GDPR-ART-28 — Article 28

- Obligation: Use a contract that binds a processor to documented instructions
- Domain: vendor-management
- Evidence artifact: Vendor / Third-Party Register
- Open schema: https://presencis.com/schemas/vsbom.schema.json
- Cross-mapped frameworks: dora, uk-gdpr
- Official text: https://eur-lex.europa.eu/eli/reg/2016/679/oj
- Audit question: Is each processor of personal data named on a register and bound by an Article 28 contract?

### GDPR-ART-30 — Article 30

- Obligation: Keep a record of processing activities
- Domain: data-governance
- Evidence artifact: Data Governance & Provenance Record
- Open schema: https://presencis.com/schemas/ai-bom.schema.json
- Cross-mapped frameworks: uk-gdpr
- Official text: https://eur-lex.europa.eu/eli/reg/2016/679/oj
- Audit question: Does the record of processing activities cover the AI-related processing, including purposes, categories of data, and recipients?

### GDPR-ART-32 — Article 32

- Obligation: Implement appropriate security of processing
- Domain: cybersecurity
- Evidence artifact: CBOM
- Open schema: https://presencis.com/schemas/cbom.schema.json
- Cross-mapped frameworks: hipaa, nis2, uk-gdpr
- Official text: https://eur-lex.europa.eu/eli/reg/2016/679/oj
- Audit question: Which technical and organisational measures protect personal data, and is the cryptography recorded?

### GDPR-ART-33 — Article 33

- Obligation: Notify a personal-data breach to the supervisory authority without undue delay
- Domain: incident-response
- Evidence artifact: Incident Log
- Open schema: https://presencis.com/schemas/vsbom.schema.json
- Cross-mapped frameworks: dora, nis2, uk-gdpr
- Official text: https://eur-lex.europa.eu/eli/reg/2016/679/oj
- Audit question: Is there a breach log, and were breaches that meet Article 33 notified to the supervisory authority within 72 hours of awareness?

### GDPR-ART-35 — Article 35

- Obligation: Carry out a data protection impact assessment where processing is likely to result in a high risk
- Domain: privacy
- Evidence artifact: DPIA Record
- Open schema: https://presencis.com/schemas/ai-bom.schema.json
- Cross-mapped frameworks: eu-ai-act, iso-42001, uk-gdpr
- Official text: https://eur-lex.europa.eu/eli/reg/2016/679/oj
- Audit question: Was a DPIA completed before high-risk processing started, and does it record the necessity, the risks, and the measures?

## UK GDPR

### UKGDPR-ART-5 — Article 5

- Obligation: Apply the UK GDPR principles, including storage limitation
- Domain: data-governance
- Evidence artifact: Data Governance & Provenance Record
- Open schema: https://presencis.com/schemas/ai-bom.schema.json
- Cross-mapped frameworks: gdpr
- Official text: https://www.legislation.gov.uk/eur/2016/679/article/5
- Audit question: Are UK GDPR purposes, lawful conditions, and retention periods documented for personal data the AI system uses?

### UKGDPR-ART-6 — Article 6

- Obligation: Identify a lawful basis before processing personal data
- Domain: privacy
- Evidence artifact: Data Governance & Provenance Record
- Open schema: https://presencis.com/schemas/ai-bom.schema.json
- Cross-mapped frameworks: gdpr
- Official text: https://www.legislation.gov.uk/eur/2016/679/article/6
- Audit question: Is the Article 6 lawful basis recorded for each AI-related processing activity that uses personal data?

### UKGDPR-ART-32 — Article 32

- Obligation: Apply appropriate security to personal data under the UK GDPR
- Domain: cybersecurity
- Evidence artifact: CBOM
- Open schema: https://presencis.com/schemas/cbom.schema.json
- Cross-mapped frameworks: gdpr, nis2
- Official text: https://www.legislation.gov.uk/eur/2016/679/article/32
- Audit question: Which security measures protect personal data under the UK GDPR, and is the cryptography recorded?

### UKGDPR-ART-33 — Article 33

- Obligation: Notify a personal-data breach to the ICO
- Domain: incident-response
- Evidence artifact: Incident Log
- Open schema: https://presencis.com/schemas/vsbom.schema.json
- Cross-mapped frameworks: gdpr, nis2
- Official text: https://www.legislation.gov.uk/eur/2016/679/article/33
- Audit question: Were UK GDPR breaches that require notification sent to the ICO, and is the notification on the incident log?

### UKGDPR-ART-35 — Article 35

- Obligation: Complete a DPIA before processing that is likely to result in a high risk
- Domain: privacy
- Evidence artifact: DPIA Record
- Open schema: https://presencis.com/schemas/ai-bom.schema.json
- Cross-mapped frameworks: eu-ai-act, gdpr
- Official text: https://www.legislation.gov.uk/eur/2016/679/article/35
- Audit question: Was a UK GDPR DPIA completed before the high-risk processing, including where the ICO list or Article 35(3) makes it mandatory?

### UKGDPR-ART-44 — Article 44

- Obligation: Transfer personal data outside the UK only under the UK GDPR transfer rules
- Domain: privacy
- Evidence artifact: Data Governance & Provenance Record
- Open schema: https://presencis.com/schemas/ai-bom.schema.json
- Cross-mapped frameworks: gdpr
- Official text: https://www.legislation.gov.uk/eur/2016/679/article/44
- Audit question: For each international transfer, is the UK transfer tool recorded, such as adequacy regulations, the IDTA, or the UK Addendum?

## HIPAA

### HIPAA-164-308-A-1 — 45 CFR 164.308(a)(1)

- Obligation: Run a security management process for electronic protected health information
- Domain: risk-management
- Evidence artifact: Risk Management Record
- Open schema: https://presencis.com/schemas/vsbom.schema.json
- Cross-mapped frameworks: dora, nis2
- Official text: https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.308
- Audit question: Is there a risk analysis and a risk-management record for electronic protected health information?

### HIPAA-164-308-A-6 — 45 CFR 164.308(a)(6)

- Obligation: Identify and respond to security incidents
- Domain: incident-response
- Evidence artifact: Incident Log
- Open schema: https://presencis.com/schemas/vsbom.schema.json
- Cross-mapped frameworks: gdpr, nis2
- Official text: https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.308
- Audit question: Is there a security-incident procedure and a log of incidents that affected electronic protected health information?

### HIPAA-164-308-B — 45 CFR 164.308(b)

- Obligation: Obtain satisfactory assurances from business associates
- Domain: vendor-management
- Evidence artifact: Vendor / Third-Party Register
- Open schema: https://presencis.com/schemas/vsbom.schema.json
- Cross-mapped frameworks: dora, gdpr
- Official text: https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.308
- Audit question: Is each business associate on a register and covered by a business-associate contract?

### HIPAA-164-312-A — 45 CFR 164.312(a)

- Obligation: Control access to electronic protected health information
- Domain: cybersecurity
- Evidence artifact: Signed Evidence Receipt
- Open schema: https://presencis.com/schemas/ai-bom.schema.json
- Cross-mapped frameworks: nis2
- Official text: https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.312
- Audit question: Which access controls limit electronic protected health information to authorised persons, and where is that evidence kept?

### HIPAA-164-312-B — 45 CFR 164.312(b)

- Obligation: Record and examine activity in systems that hold electronic protected health information
- Domain: logging
- Evidence artifact: Signed Evidence Receipt
- Open schema: https://presencis.com/schemas/ai-bom.schema.json
- Cross-mapped frameworks: dora, eu-ai-act
- Official text: https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.312
- Audit question: Do systems that hold electronic protected health information record activity that can be examined later?

### HIPAA-164-312-E — 45 CFR 164.312(e)

- Obligation: Protect electronic protected health information transmitted over a network
- Domain: cybersecurity
- Evidence artifact: CBOM
- Open schema: https://presencis.com/schemas/cbom.schema.json
- Cross-mapped frameworks: gdpr, nis2
- Official text: https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.312
- Audit question: Is transmission security, including encryption where the risk analysis requires it, recorded for electronic protected health information?

### HIPAA-164-316 — 45 CFR 164.316

- Obligation: Keep security policies and procedures in written or electronic form
- Domain: quality-management
- Evidence artifact: Risk Management Record
- Open schema: https://presencis.com/schemas/vsbom.schema.json
- Cross-mapped frameworks: iso-42001
- Official text: https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.316
- Audit question: Are the security policies and procedures documented, retained, and available for the period 164.316 requires?

### HIPAA-164-404 — 45 CFR 164.404

- Obligation: Notify affected individuals of a breach of unsecured protected health information
- Domain: incident-response
- Evidence artifact: Incident Log
- Open schema: https://presencis.com/schemas/vsbom.schema.json
- Cross-mapped frameworks: gdpr, uk-gdpr
- Official text: https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-D/section-164.404
- Audit question: Were individuals notified of breaches of unsecured protected health information, and is the notice recorded?

### HIPAA-164-502 — 45 CFR 164.502

- Obligation: Use and disclose protected health information only as the Privacy Rule permits
- Domain: privacy
- Evidence artifact: Data Governance & Provenance Record
- Open schema: https://presencis.com/schemas/ai-bom.schema.json
- Cross-mapped frameworks: gdpr, uk-gdpr
- Official text: https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-E/section-164.502
- Audit question: Are permitted uses and disclosures of protected health information documented, including the minimum-necessary decision where it applies?

### HIPAA-164-530 — 45 CFR 164.530

- Obligation: Keep administrative safeguards for privacy, including a designated privacy official and complaint process
- Domain: privacy
- Evidence artifact: Data Governance & Provenance Record
- Open schema: https://presencis.com/schemas/ai-bom.schema.json
- Cross-mapped frameworks: gdpr
- Official text: https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-E/section-164.530
- Audit question: Is a privacy official designated, and are privacy policies, workforce training, and complaints documented?

