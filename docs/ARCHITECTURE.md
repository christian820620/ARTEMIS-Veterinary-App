# Frontend Architecture

## Status

Phase 5 runs in the browser. React Router composes the application shell with screen components. The patient ID in the URL selects the record for the profile, SOAP editor and visualization workspace. Unknown IDs show a recovery link.

The [mock patient service](../src/services/patients.js) holds the shared in-memory fixtures, additions and saved notes. Form state stays local until submitted. The [mock authentication service](../src/services/auth.js) checks exact demo credentials and stores only a session flag in sessionStorage. This is not an access-control boundary. When backend integration is authorized, replace the credential check, session lookup and sign-out with Supabase Auth calls; update the route guard for asynchronous session initialization and auth changes. Database authorization must be enforced separately, not by the route guard.

## Technology direction

- React with JavaScript/JSX and Vite for the browser application.
- Three.js through React Three Fiber, with React Three Drei for viewer controls and helpers.
- GLB/glTF for animal model assets.
- Supabase and PostgreSQL remain the selected future backend technologies.
- GitHub is the planned source-control platform.
- Tailwind CSS v4 is configured through its Vite plugin because the Figma export imports Tailwind; its screen styles are primarily custom CSS.

## Proposed application boundaries

Use the established `src/` folders as the initial organization:

- `src/pages/` - screen-level composition for the dashboard, patient views, clinical records, and visualization entry points.
- `src/features/` - focused domain UI, especially the 3D visualization and annotation experience.
- `src/components/` - reusable presentation components shared by screens and features.
- `src/services/` - data access boundary. Start with mock implementations; keep UI components independent of the data source.
- `src/styles/` - application-wide design tokens and styles informed by the Figma export.
- `src/assets/` - frontend assets that are imported by the application. Publicly served animal models remain under `public/models/`.

These are intended responsibilities, not a requirement to create extra subdirectories before they are needed.

## Data flow proposal

1. A page or feature requests patient and clinical information through a service boundary.
2. During the initial frontend phase, the service returns fictional data from a local mock implementation.
3. The visualization receives the selected species/model and any current annotation data as inputs.
4. User actions are reported back to the feature/service boundary; the presentation layer does not depend on Supabase APIs.
5. In a later phase, a backend-backed service can replace the mock implementation while preserving the UI-facing contract where practical.

The precise patient, owner, clinical-record, and annotation data shapes remain open; do not treat this conceptual flow as a finalized schema.

## Viewer boundary and species support

Keep the viewer reusable across animal species. A proposed viewer boundary accepts a model reference and viewer interactions rather than embedding dog-specific logic in the rendering component. A species-to-model mapping can point to the existing canine asset and later to a feline GLB. The absence of a feline file must not require redesigning the viewer.

The supplied German Shepherd asset is one mesh with no animation data or named anatomical submeshes. Surface selection can identify a hit on that mesh, but the current asset does not provide semantic organ or layer selection. Keep the selected surface, marker, or annotation concept separate from any unverified anatomical interpretation.

### Phase 7.2 viewer modules

The visualization workspace composes three focused modules:

- `ModelRegistry.js` owns the species-to-asset mapping and availability state, so registering a future feline asset does not require changing the rendering component.
- `AnimalModel.jsx` owns GLB loading and model-space fitting. It does not interpret anatomy.
- `AnimalViewer.jsx` owns the canvas, camera, lighting, OrbitControls, loading/error states, and camera reset handle.
- `selection.js` contains serializable selection conversion and click-versus-drag filtering. It converts the Three.js world intersection point and face normal through the fitted model group into model-local arrays.
- `SurfaceMarker.jsx` renders one small, depth-tested marker in the fitted model group. It disables raycasting on the marker so it cannot interfere with later animal-surface hits.

`Workspace.jsx` remains responsible for patient-specific presentation, selection-mode state, selection clearing on patient/model changes, and deciding whether to show the viewer or the species-unavailable state. Viewer controls that are not implemented remain disabled. The model is presented as a representative canine model and not as an exact reconstruction of the selected patient's anatomy.

#### Surface selection data flow

When selection mode is active, `AnimalModel` records pointer-down coordinates and accepts a pointer-up only when movement is within the click threshold. The React Three Fiber event supplies the intersected mesh, world-space point, face normal, and face index. The point is converted with `modelGroup.worldToLocal`; the normal is transformed through the mesh world matrix and then into the model group's local space. `Workspace` stores only `{ modelId, patientId, meshId, position, normal, faceIndex }`, all plain serializable values. The marker is rendered under the same fitted group, offset slightly along the local normal, so it remains attached through camera movement, model centering/scaling, and browser resizing.

## Deferred integrations

Do not connect frontend screens directly to Supabase. Backend schema, authentication and authorization, database policies, deployment configuration, and live PIMS connectivity belong to a later explicitly scoped phase. Supabase and PostgreSQL are selected technologies, not implemented services.
