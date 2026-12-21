# Implementation status

Phase 7.2 delivers the local frontend demonstration through interactive surface selection. Sign in with **test / test**. Use fictional information only.

| Area | Implemented | Boundary |
| --- | --- | --- |
| Sign-in | Exact credential check, error feedback, tab session, sign-out | Not production authentication or authorization |
| Overview | Four fictional scheduled visits linked to records, summary cards, checklist and spotlight | Fixed demonstration schedule; checklist resets on leaving |
| Directory | Search, species filter, add-patient dialog and record navigation | Added records are in memory |
| Patient record | Owner and care details, history, diagnosis, treatment, clinical notes and viewer link | Unrecorded data is labeled rather than inferred |
| Clinical notes | One editable SOAP note per patient, vitals, save draft and complete | No versioning, signing or durable storage |
| Visualization | Patient-specific workspace, supplied canine GLB renderer, loading/error states, OrbitControls rotation/zoom/pan and camera reset | Representative single-mesh model only; medical annotations, permanent surface highlighting and feline model remain deferred |
| Surface selection | Optional selection mode, single replaceable surface hit, clear action, local-coordinate marker, drag filtering, patient/model reset | One active selection only; selection is in-memory and has no anatomical meaning or persistence |

Refresh retains the demo login but resets records and notes. Sign-out clears both. The original Figma source and model package are unchanged; no feline asset was added. Supabase, PostgreSQL and live PIMS integration remain deferred.

Verification: `npm run lint`, `npm run test`, and `npm run build` pass. Phase 7.2 adds automated coverage for click-versus-drag filtering and world-to-model-local coordinate conversion. Browser verification covered test/test login, patient directory navigation, a canine profile, the live `/patients/P-10482/viewer` route, successful GLB loading into a WebGL canvas, surface selection, marker replacement, camera movement with marker retention, camera reset with selection retention, clear, mode exit, patient switching, and the feline unavailable state. No viewer runtime errors were observed; the browser emitted only Three.js deprecation warnings. The comparison is against exported components and CSS, not a hosted prototype or screenshot baseline.

Known limitations: the supplied model is a representative German Shepherd exterior mesh with no animation or named anatomical submeshes. Selection identifies a mesh surface point, not an organ or anatomical layer; there is no saved history, refresh persistence, annotation form, permanent highlighting, disease visualization, or feline asset. The viewer uses mock patient data and demonstration authentication. Next: review the selection workflow with the team and separately authorize medical annotation/highlighting design.
