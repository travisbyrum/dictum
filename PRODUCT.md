# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Radiologists who use the workspace to review studies and prepare dictations.

## Product Purpose

Provide a front page for radiologists to manage studies and draft their dictations.

## Positioning

Not established. This prototype is not necessarily connected to a PACS system.

## Operating Context

The front page has a Worklist view and a Create study view. A study is created with a patient ID and an accession number.

## Capabilities and Constraints

This is a clickable frontend prototype. Study creation and dictation drafts are local UI interactions only; there is no backend or PACS integration. Do not persist entered patient identifiers or dictation text in browser storage. Dictation is text entry only; audio capture and transcription are out of scope.

## Evidence on Hand

No production study data or PACS connection is available. Any worklist example records used in the prototype must be clearly synthetic.

## Product Principles

- Keep study identifiers explicit in the create flow.
- Make the worklist the primary route into a study.
- Keep prototype records local to the current page session.
- Clearly distinguish synthetic examples from real patient data.
