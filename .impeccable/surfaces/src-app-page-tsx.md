---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: []
---

Scope: Dictum home route (`/`); Operate surface.

Audience and task: Radiologists review their worklist and prepare study dictations.

Actions: Switch between Worklist and Create study. Create a study with a patient ID and accession number, select it in the worklist, and draft or save text.

Content and proof: Synthetic example studies make the worklist and study-detail layout tangible. No production study data or PACS connection is available.

Constraints: Frontend-only prototype. Keep studies and draft text in page memory only. Do not persist identifiers or text. No PACS/backend, audio capture, or transcription. Warn users not to enter real patient information.

Direction: A cool-paper accession ledger with graphite rules, cobalt navigation, and a split worklist/detail surface. The memorable moment is a newly created study appearing selected in the worklist, ready for a dictation draft.

Unresolved: Real study metadata, authentication, persistence, PACS connectivity, and clinical sign-off are outside this prototype.
