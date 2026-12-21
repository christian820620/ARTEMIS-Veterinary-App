# ARTEMIS Veterinary Visualization

ARTEMIS is a Florida Gulf Coast University senior Software Engineering capstone developed with ARTEMIS Vet Technologies. It is planned as a browser-based veterinary patient-management application with an interactive 3D animal visualization experience to help veterinary professionals explain conditions to pet owners.

## Project direction

The final Project Definition Document identifies an initial dog and cat model, patient and medical-record support, and 3D model rotation, zoom, and visual markers/highlights. The current frontend phase is planned around fictional patient data and mock services. The feline model is deferred until an asset is provided.

The frontend foundation uses React, JavaScript/JSX, Vite, React Router, Lucide React, Three.js, React Three Fiber, React Three Drei, and Tailwind CSS v4 with custom CSS. Tailwind is included because the Figma export imports it; its visual system is otherwise expressed primarily in custom CSS. Supabase/PostgreSQL implementation, production authentication, and live PIMS integration are deferred.

## Documentation

- [Project context](./docs/PROJECT_CONTEXT.md)
- [Requirements and scope](./docs/REQUIREMENTS.md)
- [Frontend architecture](./docs/ARCHITECTURE.md)
- [Design system reference](./docs/DESIGN_SYSTEM.md)
- [User flows](./docs/USER_FLOWS.md)
- [3D model integration](./docs/MODEL_INTEGRATION.md)
- [Backend integration plan](./docs/BACKEND_INTEGRATION.md)
- [Implementation status](./docs/IMPLEMENTATION_STATUS.md)
- [Final Project Definition Document](./docs/Group4_Final_PDD.docx)

The Figma export is under `references/figma/`. The available German Shepherd GLB is under `public/models/canine/`; `public/models/feline/` is intentionally empty.

## Run locally

```sh
npm install
npm run dev
```

Available checks and production commands:

```sh
npm run test
npm run lint
npm run build
npm run preview
```

## Try the Phase 7.2 demo

Open the local URL printed by Vite. Sign in with username **test** and password **test** (case-sensitive). Select a visit or open Patients to find a record, edit its SOAP note, or preview the 3D workspace.

This mock login is for team testing only, not security for real patient information. Refresh keeps the login in the same browser tab, but resets fictional records and notes. Sign out from the sidebar. The canine visualization loads the supplied German Shepherd GLB with orbit, zoom, pan, and camera reset controls. Use **Select surface** to raycast a single model-surface location; a marker follows that local coordinate while the camera moves. Dragging while selection mode is active does not replace the marker. The feline model remains deferred. See [implementation status](./docs/IMPLEMENTATION_STATUS.md) for the phase boundary.
