# ARTEMIS Veterinary Visualization - Project Context

## Project background

ARTEMIS Veterinary Visualization is a senior Software Engineering capstone project at Florida Gulf Coast University, developed in collaboration with ARTEMIS Vet Technologies. The Project Definition Document (PDD) describes a new web-based product being developed from scratch, rather than an extension of an existing ARTEMIS application.

The product combines supporting veterinary patient-management functionality with an interactive 3D visualization tool. The visualization is the project's primary differentiator: veterinary professionals can use an animal model to help explain a patient's condition to its owner.

## Project objectives

- Provide veterinary professionals with an interactive way to show where a medical condition or area of concern affects an animal.
- Support viewing and interacting with an initial dog model and cat model. The PDD describes rotating or moving around the model, zooming into an area, and using markers or highlights.
- Provide supporting veterinary software for patient information, medical records, and treatment details.
- Establish a useful initial demonstration that could later be expanded with additional animals, conditions, educational information, or connections to other veterinary systems.
- Structure the frontend so future backend integration can be introduced without a major rewrite.

The first frontend development phase will use fictional patient data and mock services. Supabase, PostgreSQL, production authentication, and live PIMS integration are deferred to later work.

## Industry partner

ARTEMIS Vet Technologies is the industry partner. The PDD describes the partner's role as providing direction, veterinary subject-matter knowledge, periodic reviews, requirement clarification, and feedback. It identifies Jayda Giles as the partner contact.

## Intended users

- **Primary users:** Veterinary professionals, including veterinarians and veterinary technicians, who use the application to review patient information and explain conditions.
- **Clients and audience:** Pet owners who receive the visual explanation and need to understand the condition and possible treatment decisions.

The PDD does not define a complete user-role or permission matrix, nor does it establish that pet owners will have their own authenticated application accounts.

## Business problem

Veterinary conditions can be difficult for pet owners to understand when explained only with words, medical terminology, static diagrams, or photographs. These approaches may not clearly communicate the location or effect of a condition on an animal. Veterinary professionals may also spend time searching for a suitable visual aid.

ARTEMIS aims to make these conversations more visual and consistent by letting a professional show and interact with a 3D animal model, marking or highlighting the relevant area. The intended benefit is to help owners better understand their pet's condition and make informed treatment decisions. The PDD presents these as project goals, not as measured outcomes.

## Technology and delivery baseline

The PDD establishes a browser-based application using React and React Three Fiber for the frontend and 3D interaction, Vite for development, Supabase with PostgreSQL for planned backend data and authentication, and GitHub for source management. The current planned stack also includes JavaScript/JSX, Three.js, React Three Drei, and GLB/glTF animal models.

Initial frontend work will use mock services and fictional data. Backend services, production authentication, and live PIMS integration are later-stage concerns. The PDD notes that a specific cloud hosting provider has not been selected.

## Reference materials reviewed

- The authoritative [Project Definition Document](./Group4_Final_PDD.docx) describes the project purpose, initial animal-model scope, technology decisions, and planned delivery.
- The accessible [Figma export source](../references/figma/figma_unzipped/src/App.tsx) and [stylesheet](../references/figma/figma_unzipped/src/index.css) show sign-in, overview, patient-record, clinical-note, and client-message screens. The export uses DM Sans and Manrope fonts and references an external Unsplash dog image. Its sample content is design material, not by itself an approved product requirement.
- No local screenshots, standalone design-image files, or Figma-hosted prototype URL were found in the accessible `references/figma/` contents. The available material is exported source and configuration; visual comparison against an original Figma prototype is therefore not possible from the current workspace alone.
- The provided [canine GLB model](<../public/models/canine/low-poly-german-shepherd-dog-3d-model-free/source/German shepherd_glb.glb>) is a glTF 2.0 binary, 6,208,160 bytes. Its metadata describes one scene node, one mesh with one triangle primitive, 24,379 position vertices, 58,623 indices (19,541 triangles), and one PBR material. The base-color image is embedded in the GLB. The model contains no animation, skin, or camera data, and its mesh is not divided into named anatomical submeshes. Region-specific highlighting will need to be evaluated against the actual geometry rather than assuming body-part meshes are available.
- A separate 4096 x 4096 JPEG is present at [the canine texture file](<../public/models/canine/low-poly-german-shepherd-dog-3d-model-free/textures/German+shepherd.glb_basecolor.jpg_0.jpeg>). It is not byte-identical to the image embedded in the GLB, so the two should not be assumed interchangeable without further comparison.
- The feline model directory is intentionally empty apart from its tracking placeholder; no feline model was available to inspect.

## Source of truth

Use the PDD as the authority for project scope and established technology decisions. Use the Figma prototype as the primary visual-design reference when it is available. If mockup content, this context summary, and approved requirements differ, confirm the intended scope against the PDD and project stakeholders rather than inferring requirements from illustrative screens.
