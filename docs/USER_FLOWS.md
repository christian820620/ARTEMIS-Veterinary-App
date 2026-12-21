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

## Implemented prototype flow (current instructions, not additional PDD requirements)

1. Sign in at /sign-in with test/test. Open /dashboard or /patients and select a canine profile. /notes opens the note directory.
2. From /patients/:id open 3D visualization (/patients/:id/viewer). Drag to rotate, scroll to zoom, right-drag to pan or reset. Feline records show an unavailable state.
3. Select surface and click a point. Optionally choose Highlight surface, adjust radius, color and opacity, or remove the tint. Clear selection leaves saved findings intact.
4. Add finding, enter a title and clinical description, optionally enter severity and an owner explanation, then save or cancel. Repeat to add more. Select a number or list entry, edit, hide/show or confirm deletion.
5. Review patient-level findings in the profile or /patients/:id/note. SOAP drafts and completed notes remain in memory; the four SOAP sections are required for completion. Save edits before navigating away.
6. Check Present individually. This approval is independent of clinical visibility. Review the displayed owner text; blank text permits the marker and optional highlight only. Enter Presentation Mode, navigate with markers or Previous/Next, optionally use fullscreen, and exit to resume editing. Only saved versions are presented.
7. Sign-out clears temporary records and notes, not saved browser findings. No owner account or live clinical connection exists.

## Deferred flow

Production sign-in, data persistence through Supabase/PostgreSQL, owner accounts, and PIMS-connected workflows are later-phase concerns. The initial frontend should demonstrate flows using fictional data and mock services only.

## Implemented application routes

| Route | Working flow |
| --- | --- |
| /sign-in | Enter test / test; submit by button or Enter. Incorrect values show an error. |
| /dashboard | Pick a scheduled visit, open the spotlight record, or start the featured patient’s note. |
| /patients | Search name, owner, breed or ID; filter by species; add a fictional patient in the dialog. |
| /patients/:id | Switch between overview and clinical notes; open the editor or 3D workspace. |
| /notes | Choose the patient whose note you want to edit. |
| /patients/:id/note | Edit SOAP fields and vitals. Save a draft or complete all four sections before marking complete. |
| /patients/:id/viewer | Select, highlight, save and present findings on available models. |

A signed-out visit to a clinical route returns to sign-in. Refresh restores the login and saved findings but not SOAP edits. Use the sidebar to sign out. No messages, registration or account recovery are implemented in this phase.
