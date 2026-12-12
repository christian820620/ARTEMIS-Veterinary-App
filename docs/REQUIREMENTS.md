# Requirements and Scope

## Status and source labels

- **PDD** - explicitly documented in the final Project Definition Document; authoritative for project scope and selected technologies.
- **Current instruction** - established direction for the initial frontend phase.
- **Figma observation** - present in the exported design source, but not automatically an approved requirement.
- **Proposal** - a practical implementation detail to confirm as development proceeds.

## Documented in the PDD

- **PDD-01 - Web application:** ARTEMIS is planned as an application accessed through a web browser.
- **PDD-02 - Veterinary information:** The system includes supporting veterinary software for patient information, medical records, and treatment details.
- **PDD-03 - Animal models:** The initial project target includes at least one dog model and one cat model.
- **PDD-04 - Model interaction:** Veterinary professionals should be able to move around the 3D model and zoom in on specific areas.
- **PDD-05 - Visual explanation:** Users should be able to use visual markers or highlighted areas to explain a condition or disease.
- **PDD-06 - Purpose:** The visualization is intended to help veterinary professionals explain medical information to pet owners.
- **PDD-07 - Technology selections:** The PDD selects React, React Three Fiber, Vite, Supabase, PostgreSQL, and GitHub. See [Project Context](./PROJECT_CONTEXT.md) for the current full planned stack.

The PDD describes goals and planned capabilities, but does not provide detailed acceptance criteria for every feature.

## Current frontend-phase direction

These are current project instructions, not additional claims about what the PDD specifies:

- Use fictional patient data and mock services for initial frontend development.
- Do not implement Supabase, PostgreSQL, production authentication, or live PIMS integration in this phase.
- The cat model is deferred until one is supplied. Keep the viewer architecture able to accept a feline GLB later.
- The initial viewer is expected to provide camera controls, selection of a surface on the supplied model, visual markers, and annotations.
- The supplied German Shepherd asset has one mesh and no animation data. Do not treat it as providing independently selectable organs or anatomical layers.

## Features observed in the Figma export

The exported source contains a sign-in screen, overview dashboard, patient record, clinical-note form, and client-message screen. It also depicts a schedule, tasks, patient summary, health metrics, alerts, and conversation UI. These are **visual-reference observations**, not confirmed functional requirements. The Figma export does not contain a 3D viewer.

## Proposed implementation details

The following are design suggestions, not requirements established by the PDD:

- Represent a selected point on the current single mesh as a surface hit, rather than mapping it to an organ or named body part.
- Keep viewer controls and annotation placement independent of the species-specific model file.
- Keep frontend data access behind service interfaces so mock services can later be replaced by backend-backed services.
- Treat the Figma sample records and copy as illustrative; replace them with approved fictional data for the demo.

## Deferred scope

- Supabase and PostgreSQL implementation, production authentication, and live PIMS integration.
- A feline model and any model-specific validation for feline geometry.
- Independent selection of organs or anatomical layers unless a future asset and approved requirements support it.
- Production hosting choice; the PDD says a provider has not yet been selected.

## Open questions

The PDD does not settle the detailed patient/owner fields, user roles and permissions, the initial condition catalogue, annotation persistence and editing rules, backend API contracts, or measurable acceptance criteria. No Figma-hosted prototype URL or screenshots were found in the accessible workspace. Confirm these details with the team or partner when they affect implementation; do not infer them from sample screens.
