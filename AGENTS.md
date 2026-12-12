# ARTEMIS Project Guidance

- Use `docs/PROJECT_CONTEXT.md` and the final PDD as the project context. The PDD is authoritative for documented scope and selected technologies.
- Keep PDD requirements, current user instructions, Figma observations, and implementation proposals clearly distinguished. Do not treat sample content in the Figma export as approved requirements.
- For an explicitly requested initial frontend phase, use fictional patient data and mock services. Keep data access behind service boundaries so later Supabase/PostgreSQL integration does not require coupling the UI to a backend.
- Supabase, PostgreSQL, production authentication, and live PIMS integration are deferred. Do not connect or implement them unless a later task explicitly authorizes that phase.
- The available German Shepherd GLB contains one mesh and no animation or anatomical submeshes. Surface selection, markers, and annotations may be supported, but do not claim independent organ or anatomical-layer selection.
- The feline model is deferred. Keep the viewer species-neutral and do not invent or generate a cat model.
- Treat the Figma export as the available visual reference. No prototype URL or screenshots are currently available in the workspace.
- Do not initialize a framework, install dependencies, or implement application code unless the user explicitly requests implementation. Keep documentation consistent with confirmed project decisions.
