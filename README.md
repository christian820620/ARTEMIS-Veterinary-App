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

## Try the Phase 7.6 demo

Sign in with **test / test**, open Patients → Cooper Williams → 3D visualization. Choose **Select surface**, click the animal, optionally highlight the area, then **Add finding**. Save a fictional title and description. Check **Present** for the saved findings to show, then enter presentation mode. See [user flows](./docs/USER_FLOWS.md).

Use fictional information only. Saved findings for built-in canine records remain in this browser’s localStorage after refresh and sign-out. Delete demo findings when finished, especially on shared devices. Login is a tab-session flag, not security. Added patients and SOAP edits still reset; temporary patients support preview only. No backend or feline asset is connected.
