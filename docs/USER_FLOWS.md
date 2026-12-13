# User Flows

## Scope labels

- **Figma-observed** flows describe interactions implemented in the exported source; they are visual-reference behavior, not approved product requirements.
- **PDD** flows reflect project goals documented in the final PDD.
- **Proposed** flows are implementation guidance for the initial frontend and require refinement where product rules are not specified.

## Figma-observed flows

### Sign-in to overview

1. A user sees the sign-in screen and selects Sign in.
2. The export changes local UI state and shows the Overview screen.
3. Selecting Sign out returns to the sign-in screen.

This is a demonstration interaction only. The export does not authenticate a user or call a service.

### Overview to patient record

1. The Overview presents schedule, summary cards, tasks, and a patient spotlight.
2. Selecting the featured appointment or patient link opens the patient view.
3. The patient view shows a health summary, recent activity, care details, and alerts.

### Patient record to clinical note

1. The patient view offers a New note action.
2. The clinical-note screen shows Subjective, Objective, Assessment, and Plan fields, vitals, and note details.
3. Save draft or Complete note displays a brief local saved state; the export does not persist the note.

### Client messages

1. The Messages view lists conversations.
2. Selecting a conversation displays its chat.
3. Submitting non-empty text appends it to local screen state.

Search, filters, attachments, and several controls are visual affordances in the export; their complete behavior is not established by that source.

## PDD-supported visualization goal

The PDD describes a veterinary professional showing a dog or cat model to an owner, moving around the model, zooming into an area, and using a marker or highlight to explain a condition. This is the documented goal; detailed step-by-step behavior and annotation rules are not specified.

## Proposed initial viewer flow

1. Open a patient in the frontend and enter the visualization feature.
2. Display the model appropriate to the patient species when an asset is available. The current German Shepherd model is available; the feline model is deferred.
3. Use camera controls to rotate/orbit and zoom the model.
4. Select a surface point on the available mesh.
5. Place a visual marker and enter an annotation for the area being discussed.
6. Review or dismiss the selection and annotation within the current mock-data experience.

Surface selection on the current asset does not identify an organ or anatomical layer. Whether annotations are saved, edited, or associated with a clinical record is not defined; do not imply persistence until those behaviors are approved.

## Deferred flow

Production sign-in, data persistence through Supabase/PostgreSQL, owner accounts, and PIMS-connected workflows are later-phase concerns. The initial frontend should demonstrate flows using fictional data and mock services only.

## Implemented Phase 5 routes

| Route | Working flow |
| --- | --- |
| /sign-in | Enter test / test; submit by button or Enter. Incorrect values show an error. |
| /dashboard | Pick a scheduled visit, open the spotlight record, or start the featured patient’s note. |
| /patients | Search name, owner, breed or ID; filter by species; add a fictional patient in the dialog. |
| /patients/:id | Switch between overview and clinical notes; open the editor or 3D workspace. |
| /notes | Choose the patient whose note you want to edit. |
| /patients/:id/note | Edit SOAP fields and vitals. Save a draft or complete all four sections before marking complete. |
| /patients/:id/viewer | Review patient context and observations. Rendering and controls are deferred. |

A signed-out visit to a clinical route returns to sign-in. Refresh restores the login but not clinical edits. Use the sidebar to sign out. No messages, registration or account recovery are implemented in this phase.
