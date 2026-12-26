# ClearToPour

Know you are clear before the concrete truck arrives.

A working construction-compliance sandbox for small US general contractors. The main journey runs MS-103 from 55 High risk through renewed COI (75), passed Sandbox footing inspection (100), and human Safety manager clearance. Crew messaging updates from the private demo every three seconds.

## Features

Clearance scoring; gap fixes; site-note hazard reader with exact quotes; permit expiry and draft extension; safety sign-off; correction letter drafts; OSHA deadline task; source-backed sample-rule answers. Admin overview, approvals, automations and searchable audit log.

## Routes

/, /app, /features, /demo-user, /demo-admin, /admin, /data, /security, /architecture, /presentation, /pitchdeck, /audit, /launch, /docs, /docs/prompt; plus milestone, crew, note-reader, permit, inspection, deadline and ask screens.

## Data and safety

Lovable Cloud stores eight record tables and opaque-cookie anonymous demo sessions. All direct browser access is denied by row security. Server operations verify the cookie and scope every record to its session. Roles are switchable demo roles, not production accounts. Only Safety manager can clear. All people/companies are invented. The fixed demo clock is Jan 4 2027, 8 AM Central.

## AI limits

Live note/correction generation uses Lovable AI Gateway. Output is validated against sample R1–R10 and exact quotes; errors or slow results use a labeled rule-based result. AI never declares a site safe and never sends city/OSHA/SMS messages. Sample codes require confirmation with OSHA and the city; no certification claimed. Agent guidance is editable by the demo Admin; mandatory safety instructions stay enforced. Production identities and actual integrations are not built.

## Development

`bun run dev`, `bun run test -- --maxWorkers=2`. Feature verification appears at /features and /audit; audit scores are displayed only after a run.
