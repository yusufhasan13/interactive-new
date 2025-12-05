# My Inbox Media (MIM) Website — Development Plan

Objectives
- Ship a premium, multipage website that proves MIM’s "Concept to Commissioning" differentiation with Glassmorphism, full 3D WebGL, Gemini AI, and a CMS.
- Deliver a Core AI POC first (Gemini 2.5 Flash via Emergent LLM key) to de-risk integration, then build V1 around it.
- Implement all 7+ service pages with consistent design tokens (void blue → charcoal, accents: digital cyan, fabrication orange, eco green) and typography (Unbounded + Inter).
- Provide a basic CMS (content CRUD in Mongo via FastAPI) that powers copy/portfolio; add authentication later.
- Ensure accessibility, testing hooks (data-testid everywhere), and performance (lazy 3D, skeletons, error/empty states).

Phased Implementation (POC required)

Phase 1: Core AI POC (Status: In Progress)
- Integration setup: Call Integration Playbook Agent for "Gemini 2.5 Flash (text) via Emergent LLM key"; confirm SDK/HTTP pattern for Python (FastAPI) and key usage.
- Key management: Retrieve EMERGENT_LLM_KEY via emergent_integrations_manager (no user key sharing). Store in server env.
- Backend POC: Add /api/ai/test (POST {prompt}) that returns Gemini text; log latency/errors; handle rate limits gracefully.
- Web search: Validate best practices for Gemini 2.5 prompt/temperature, safety settings, and streaming vs non-streaming.
- Verification: Simple python -c curl test + supervisor logs to confirm valid response; iterate until reliable.
- User stories:
  1) As a user, I can send a short prompt and receive an AI-generated response.
  2) As a user, I see helpful error text if the AI service is unavailable.
  3) As a user, I can retry the AI request without reloading the app.
  4) As a user, I see a loading indicator while the AI is generating.
  5) As a user, I see the response and prompt echoed for context.

Phase 2: V1 App Development (Status: Not Started)
- Frontend foundation:
  - Add dependencies: three, @react-three/fiber, @react-three/drei, framer-motion, @studio-freight/lenis (via yarn add).
  - Inject Google Fonts (Unbounded, Inter). Apply tokens from design_guidelines to index.css; default dark mode.
  - Router: Multipage routes — Home, Indoor LED, Outdoor LED, Interactive Activations, VR, Fabrication, Wayfinding, Portfolio, Contact, About.
  - Navigation: Glass top nav with active states; MIM logo (provided image URL) at left.
  - Hero: Split-screen R3F pylon (wireframe vs emissive) with draggable handle; CTA buttons (Book Demo, View Portfolio).
  - Sections: Build 6 service pages per specs (Pixel Peep on Indoor; Weather Simulator toggles on Outdoor; WebGL smoke on Interactive; 360 pano on VR; Industrial video overlay on Fabrication; 3D parallax mall on Wayfinding).
  - Portfolio: Horizontal scrollytelling + masonry grid; placeholder assets via Vision Agent; skeletons and error/empty states.
  - Contact: Shadcn Form (Name/Email/Country/Interest), Sonner toast on submit.
  - Test IDs: Add data-testid to nav links, CTAs, forms, Canvas, controls.
- Backend foundation:
  - Models (UUID + timezone-aware timestamps): ContentPage, Service, PortfolioItem, ClientLogo, ContactSubmission.
  - CRUD APIs (FastAPI, prefix /api): /content, /services, /portfolio, /clients, /contact (create only), /ai/generate (from Phase 1).
  - Mongo via MONGO_URL; bind 0.0.0.0:8001; CORS already present; ensure Pydantic response models.
- CMS (no auth yet):
  - Admin screens to manage copy/portfolio (create/update/delete) with validation and previews; image fields use URL (no uploads in V1).
- Visual content:
  - Use Vision Agent to fetch placeholder hero/fabrication/portfolio images.
  - Apply design tokens: primary interactive elements in digital cyan (#00F0FF), structural CTAs/or accents in fabrication orange (#FF6B00), sustainability badges eco green (#00FF94).
- Testing (end of Phase 2):
  - Call Testing Agent for: navigation, 3D hero render, Indoor Pixel Peep, Outdoor weather toggles, portfolio load, CMS CRUD, AI endpoint happy/error paths.
- User stories:
  1) As a visitor, I can explore all services via a clear glass navigation with active states.
  2) As a visitor, I can interact with a 3D hero slider to experience "structure vs surface" instantly.
  3) As a content editor, I can edit Home hero copy and see it live instantly.
  4) As a marketer, I can add a new portfolio project (title, image URL, tags) and it appears on the site.
  5) As a visitor, I can submit a contact form and receive a success toast.

Phase 3: Feature Expansion (Status: Not Started)
- CMS + Auth:
  - Add JWT-based admin auth (login/logout), protected routes, role: admin.
  - Form polish with optimistic updates and error toasts; pagination for portfolio.
- Interactive depth:
  - Complete draggable handle physics on hero; enhance bloom/postprocessing.
  - Pixel Peep magnifier with adjustable zoom; tooltips for pixel pitch.
  - Weather Simulator uniforms controlling sand/rain/sun lens flare; presets (Sandstorm, Heat, Rain).
- AI Experiences:
  - "Whisper Your Mind" page: mic input → prompt → Gemini text → drive WebGL shader art (no image gen); save sessions to Mongo.
- Performance & A11y:
  - Lazy load 3D, dpr control; reduce motion support; keyboard nav for sliders/switches.
- Testing (end of Phase 3): Testing Agent full regression (auth flows, CMS, AI page, 3D interactions).
- User stories:
  1) As an admin, I can log in and manage site content securely.
  2) As a creative, I can use Pixel Peep to inspect fine pitch on Indoor LED.
  3) As a prospect, I can toggle "Sandstorm" and see how Outdoor LED withstands it.
  4) As a visitor, I can speak a prompt and watch generative visuals respond.
  5) As an admin, I can review and delete AI session logs from the CMS.

Phase 4: Polish, QA, and Launch Readiness (Status: Not Started)
- Brand polish: clients strip, ISO/USGBC badges as etched crystal; light-mode variant.
- SEO & Meta: Titles/descriptions per page; OpenGraph images; sitemap; robots.
- Analytics & Logging: Basic pageview tracking; backend structured logs for API errors.
- Security & Hardening: Rate-limit AI; validate URLs in CMS; sanitize HTML; 404/500 pages.
- Final Testing: Testing Agent for E2E; Lighthouse perf check; cross-browser; mobile touch targets.
- User stories:
  1) As a visitor, I can browse on mobile smoothly with accessible touch targets.
  2) As a searcher, I can discover service pages with rich snippets.
  3) As a stakeholder, I can view a portfolio case study in a clean, glass tile.
  4) As an admin, I can export a CSV of portfolio entries (simple endpoint).
  5) As a visitor, I can switch to light mode while maintaining legibility.

Implementation Steps (high level)
- Backend: Define models (UUID), Pydantic schemas, CRUD routes under /api, AI routes using Gemini; ensure CORS; bind to 0.0.0.0:8001.
- Frontend: Install libs via yarn, set tokens/fonts, scaffold routes/pages/components (reuse Shadcn UI), integrate R3F scenes, wire CMS views.
- Content: Use Vision Agent for placeholders; integrate provided MIM logo; seed initial services/portfolio via scripts.
- Testing: Always run Testing Agent after Phase 2 and 3; fix issues from high → low priority before proceeding.

Next Actions (immediate)
1) Run integration playbook for Gemini 2.5 Flash and fetch EMERGENT_LLM_KEY via manager.
2) Implement Phase 1 POC: backend /api/ai/test + curl verification.
3) yarn add three @react-three/fiber @react-three/drei framer-motion @studio-freight/lenis.
4) Apply design tokens and fonts; add Nav + route scaffolds; place logo.
5) Set up initial CMS models/endpoints and a minimal Admin page (no auth) to edit Home hero copy.

Success Criteria
- POC: /api/ai/test returns valid Gemini text reliably with graceful error handling.
- V1: Multipage site loads with 3D hero, all 7+ service pages, portfolio grid, contact form, and CMS-driven copy/portfolio.
- AI Feature: "Whisper Your Mind" demo returns creative text and drives a visible WebGL reaction.
- CMS: Editors can create/update/delete content; changes reflect on frontend without restart.
- Quality: All interactive elements have data-testid; E2E tests from Testing Agent pass; no console errors; accessible contrast; performance optimized (lazy 3D, skeletons).
