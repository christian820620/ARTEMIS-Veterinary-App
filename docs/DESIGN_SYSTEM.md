# Design System Reference

## Source and confidence

This document records visual choices found in the exported [Figma application source](../references/figma/figma_unzipped/src/App.tsx) and [stylesheet](../references/figma/figma_unzipped/src/index.css). Treat them as the primary available visual reference, not as proof that every screen or behavior is an approved product requirement. No screenshots or Figma-hosted prototype URL were found in the accessible workspace.

## Visual direction

The export uses a calm veterinary-clinic style: deep teal navigation, light neutral page surfaces, white cards, teal primary actions, and coral accents. It uses rounded controls and cards, compact labels, subtle borders/shadows, and a consistent set of inline SVG line icons.

## Colors observed

| Purpose | Reference value |
| --- | --- |
| Main text | `#17272d` |
| Page background | `#f5f7f5` |
| Sidebar / dark teal | `#123c43` |
| Primary action | `#176e67` |
| Teal emphasis | `#2d897f` |
| Active navigation accent | `#6bc3b8` |
| Coral accent / badges | `#e27857` |
| Card surface | `#ffffff` |
| Common border | `#e4e9e6` |
| Muted text | `#758186` |

These are sampled values from the stylesheet, not a finalized token API. Preserve contrast and verify colors if the visual design is revised.

## Typography

- Body and general UI: DM Sans.
- Headings and the wordmark: Manrope.
- Both fonts are imported from Google Fonts in the export, with a sans-serif fallback. Their availability in a production environment has not been decided.

## Layout and navigation

- Desktop layout: fixed left sidebar (246 px), sticky top bar (74 px), and a padded content area.
- Sidebar navigation labels: Overview, Patients, Clinical notes, and Messages.
- The top bar includes page title, patient search, notification control, and clinician profile.
- Responsive stylesheet breakpoints are 1050 px, 760 px, and 430 px. At narrower widths the sidebar becomes a menu, dashboard grids collapse, and the messages layout changes.

## Components and patterns observed

- Brand mark and wordmark; sign-in form with password visibility and keep-signed-in control.
- Primary and secondary buttons, icon buttons, search fields, badges, avatars, breadcrumbs, and cards.
- Overview widgets: appointment schedule, summary metrics, tasks, and patient spotlight.
- Patient record: patient header, health summary, activity timeline, care details, and alerts.
- Clinical note form: Subjective, Objective, Assessment, and Plan sections, plus vitals and note actions.
- Messages: conversation list, chat history, and message composer.
- Visible keyboard focus treatment is defined for buttons and form controls.

The sample copy and records in these screens are illustrative. The export references an external Unsplash image and Google Fonts; neither is a locally supplied design asset. The exported application contains no 3D viewer styling.

## Phase 5 application adaptations

The app reuses the exported brand and inline icons, split sign-in illustration/photo treatment, sidebar, sticky header, practice and clinician identity, dashboard cards, schedule, spotlight, patient header, vitals and SOAP layout. The directory, native add dialog and species-neutral viewer placeholder extend the same styles; they are implementation decisions, not additional Figma screens. The unsupported messaging, recovery and notification actions are omitted. Google Fonts and the reference photo require network access for exact visual fidelity.
