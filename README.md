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

## Current status

The Vite/React foundation and temporary environment screen are in place. The screen does not implement patient workflows, mock services, or a 3D viewer yet. Vite serves files under `public/` at the site root and copies them into production builds. See [implementation status](./docs/IMPLEMENTATION_STATUS.md) for verified scope and remaining work.
