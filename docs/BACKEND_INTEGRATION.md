# Backend Integration Plan
## Implemented mock findings boundary

[src/services/annotations.js](../src/services/annotations.js) provides list, lookup, create, update and delete operations. The versioned localStorage key combines patient and model IDs. Each JSON row contains a UUID, patientId, modelId, asset path, meshId, position, normal, faceIndex, title, description, owner explanation (owner), severity, optional highlight (radius, color, opacity) and ISO createdAt/updatedAt. Invalid collections, incompatible asset paths, duplicate IDs and storage failures surface errors instead of silently replacing data.

Only built-in demo patients have stable identities. New patients are preview-only; SOAP notes and visits have no durable identifiers. Findings are patient-level context, not proof of documentation at a particular visit. Refresh and sign-out retain browser findings, not drafts or approvals. Browser data is unencrypted, origin-specific and shared across demo sessions. Never use real data.

Future Supabase work needs authenticated practice-scoped access policies, durable patient/record foreign keys, versioned asset identity and migration rules, validated writes, conflict handling, audit history and explicit owner-facing permissions. Replace synchronous storage with asynchronous service calls and pending/error states. No backend is connected.

## Selected technologies and current phase

The PDD selects Supabase and PostgreSQL for planned patient information, medical records, and treatment details. Supabase authentication and APIs are also identified in the PDD. These technologies remain selected, but backend implementation is deferred.

The initial frontend uses fictional patient data and mock services. Do not connect to a live Supabase project, create a production schema, implement production authentication, or integrate a PIMS as part of this phase.

## Proposed integration boundary

- Keep UI components dependent on application-level service interfaces rather than Supabase client calls.
- Provide mock implementations for frontend development and demonstrations.
- When backend work is authorized, implement backend-backed services behind those interfaces and preserve the UI contract where practical.
- Keep model rendering and surface interaction independent of how patient data is retrieved.

This boundary is a proposed architecture, not a finalized API contract.

## Data scope documented by the PDD

The PDD identifies patient information, medical records, and treatment details as data the planned system will manage. It does not define a database schema, required fields, ownership rules, retention policy, or detailed API.

The Figma export depicts owner/client information, appointments, messages, notes, health metrics, and alerts. Those are design observations, not a finalized data model.

## Decisions required before backend implementation

- Confirm user roles, authentication lifecycle, and authorization boundaries.
- Define and review the PostgreSQL schema and Supabase access policies.
- Specify service/API contracts and validation/error behavior.
- Decide which patient, owner, clinical-record, treatment, and annotation data must be persisted.
- Define annotation-to-patient or annotation-to-record relationships, if required.
- Establish environment and secret handling, deployment, backup, and data-protection practices.
- Obtain PIMS integration requirements and partner-approved connectivity details.

The PDD identifies security, service availability, internet connectivity, and hosting cost as project considerations. A hosting provider has not been selected.
