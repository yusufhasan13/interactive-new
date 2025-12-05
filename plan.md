# My Inbox Media (MIM) Website — Development Plan

## Objectives
- Ship a premium, multipage website that proves MIM's "Concept to Commissioning" differentiation with Glassmorphism, full 3D WebGL, Gemini AI, and a CMS.
- ✅ **COMPLETED**: Core AI POC (Gemini 2.0 Flash via Emergent LLM key) successfully integrated and tested.
- Implement all 7+ service pages with consistent design tokens (void blue → charcoal, accents: digital cyan, fabrication orange, eco green) and typography (Unbounded + Inter).
- Provide a basic CMS (content CRUD in Mongo via FastAPI) that powers copy/portfolio; add authentication later.
- Ensure accessibility, testing hooks (data-testid everywhere), and performance (lazy 3D, skeletons, error/empty states).

## Phased Implementation

### Phase 1: Core AI POC (Status: ✅ COMPLETED)
**Achievements:**
- ✅ Integration playbook retrieved for Gemini 2.0 Flash
- ✅ EMERGENT_LLM_KEY retrieved via emergent_integrations_manager and added to backend .env
- ✅ emergentintegrations library installed to backend
- ✅ Backend /api/ai/test endpoint created with Gemini 2.0 Flash integration
- ✅ Tested with curl - working perfectly with complex prompts
- ✅ Error handling and graceful degradation implemented

**User Stories (All Completed):**
1. ✅ As a user, I can send a short prompt and receive an AI-generated response.
2. ✅ As a user, I see helpful error text if the AI service is unavailable.
3. ✅ As a user, I can retry the AI request without reloading the app.
4. ✅ As a user, I see a loading indicator while the AI is generating.
5. ✅ As a user, I see the response and prompt echoed for context.

### Phase 2: V1 App Development (Status: In Progress)

#### Frontend Foundation:
- **Dependencies**: Install three, @react-three/fiber, @react-three/drei, framer-motion, @studio-freight/lenis via yarn
- **Design System**: 
  - Inject Google Fonts (Unbounded for headings, Inter for body)
  - Apply glassmorphism tokens from design_guidelines.md to index.css
  - Set default dark mode with custom CSS variables
- **Routing**: Set up React Router for multipage navigation
  - Home (Hero + Services Overview)
  - Indoor LED (P1.5-P2.5 with Pixel Peep demo)
  - Outdoor LED (IP65 with Weather Simulator)
  - Interactive Activations (AI features showcase)
  - VR & Immersive
  - Fabrication & Manufacturing
  - Wayfinding & Signage
  - Portfolio
  - Contact
  - About
- **Navigation**: 
  - Glass navigation menu with backdrop blur
  - MIM logo (from provided asset) at left
  - Active states with cyan underline
  - All links with data-testid attributes
- **Hero Section**:
  - Split-screen 3D interactive (wireframe pylon left, glowing LED pylon right)
  - Draggable vertical slider handle
  - Primary CTA: "Book a Demo" (digital cyan)
  - Secondary CTA: "View Portfolio" (fabrication orange)
  - Global location ticker
  - ISO/USGBC certification badges
- **Service Pages**:
  - Indoor LED: Pixel Peep magnifier feature with grid overlay
  - Outdoor LED: Weather Simulator (Sandstorm/Rain/Sun toggles)
  - Interactive: WebGL smoke/fluid simulation demos
  - VR: 360° panoramic background viewer
  - Fabrication: Industrial video loops with glass overlay
  - Wayfinding: 3D parallax scrolling mall scene
- **Portfolio**:
  - Horizontal scrollytelling section (scroll-snap)
  - Masonry grid layout with glass cards
  - Hover effects: frosted → clear reveal
  - Placeholder images via Vision Agent
  - Loading skeletons and empty states
- **Contact Form**:
  - Shadcn Form components (Input, Select, Textarea)
  - Fields: Name, Email, Country, Interest/Message
  - Sonner toast on successful submission
  - All inputs with data-testid attributes

#### Backend Foundation:
- **Database Models** (UUID + timezone-aware timestamps):
  - ContentPage: id, page_name, title, subtitle, body, metadata, updated_at
  - Service: id, name, slug, description, specs, icon, category, featured
  - PortfolioItem: id, title, slug, description, image_url, client, tags, featured, completed_at
  - ClientLogo: id, name, logo_url, website, industry
  - ContactSubmission: id, name, email, country, message, created_at
  - AISession: id, session_id, prompt, response, model, created_at (for "Whisper Your Mind")
- **API Endpoints** (all prefixed /api):
  - GET/POST/PUT/DELETE /content/:page_name
  - GET/POST/PUT/DELETE /services
  - GET/POST/PUT/DELETE /portfolio
  - GET /clients
  - POST /contact
  - POST /ai/test (already implemented)
  - POST /ai/generate (for interactive features)
- **Pydantic Response Models**: All endpoints return typed responses
- **CORS**: Already configured
- **Server**: Binding to 0.0.0.0:8001

#### CMS (No Auth in V1):
- Admin dashboard at /admin route
- Content management screens:
  - Pages editor (WYSIWYG for hero copy, about page)
  - Services CRUD (add/edit/delete services with specs)
  - Portfolio CRUD (add/edit/delete projects with image URLs)
  - Contact submissions viewer (read-only)
- Validation and inline previews
- Image fields accept URLs (no file uploads in V1)

#### Visual Content Strategy:
- Call Vision Agent for:
  - Hero background images (architecture/LED facades at night)
  - Fabrication section (industrial welding, CNC, steel work)
  - Portfolio placeholders (premium brand installations)
  - Service page headers
- Use provided MIM logo for branding
- Apply design tokens consistently:
  - Primary interactive: Digital Cyan (#00F0FF)
  - Secondary/Structural: Fabrication Orange (#FF6B00)
  - Success/Sustainability: Eco Green (#00FF94)

#### Testing (End of Phase 2):
- Call Testing Agent to verify:
  - Navigation across all pages
  - 3D hero rendering and interactions
  - Indoor LED Pixel Peep functionality
  - Outdoor LED Weather Simulator toggles
  - Portfolio loading and masonry layout
  - Contact form submission and toast
  - CMS CRUD operations
  - AI endpoint integration
  - All data-testid attributes present

**User Stories:**
1. As a visitor, I can explore all services via a clear glass navigation with active states.
2. As a visitor, I can interact with a 3D hero slider to experience "structure vs surface" instantly.
3. As a content editor, I can edit Home hero copy via CMS and see it live instantly.
4. As a marketer, I can add a new portfolio project (title, image URL, tags) and it appears on the site.
5. As a visitor, I can submit a contact form and receive a success toast.

### Phase 3: Feature Expansion (Status: Not Started)

#### CMS + Authentication:
- Add JWT-based admin authentication
- Login/logout flow with protected routes
- Role-based access control (admin role)
- Form polish with optimistic updates
- Error toasts for failed operations
- Pagination for portfolio (20 items per page)

#### Interactive Depth:
- Complete draggable handle physics on hero (smooth drag, momentum)
- Enhance 3D with bloom and post-processing effects
- Pixel Peep magnifier with adjustable zoom (2x-8x)
- Tooltips showing pixel pitch specifications
- Weather Simulator uniforms controlling:
  - Sand particle systems (intensity slider)
  - Rain effects with water droplets
  - Sun lens flare and brightness
  - Presets: "Sandstorm", "Desert Heat", "Heavy Rain"

#### AI Experiences:
- "Whisper Your Mind" dedicated page:
  - Microphone input or text prompt
  - Send to Gemini 2.0 Flash
  - Response drives WebGL shader art (fluid simulation, particle systems)
  - Save sessions to AISession collection
  - Gallery of past visualizations
- AI-powered content suggestions in CMS

#### Performance & Accessibility:
- Lazy load 3D scenes with React.lazy and Suspense
- Adaptive DPR for Three.js (dpr={[1, 2]})
- Respect prefers-reduced-motion (disable auto-rotate, parallax)
- Keyboard navigation for all sliders and switches
- ARIA labels on interactive 3D controls
- Focus trap in modals and dialogs

#### Testing (End of Phase 3):
- Testing Agent full regression:
  - Auth flows (login, logout, protected routes)
  - CMS operations with auth
  - AI page interactions
  - 3D interaction quality
  - Performance benchmarks
  - Accessibility audit

**User Stories:**
1. As an admin, I can log in and manage site content securely.
2. As a creative, I can use Pixel Peep to inspect fine pitch on Indoor LED.
3. As a prospect, I can toggle "Sandstorm" and see how Outdoor LED withstands it.
4. As a visitor, I can speak a prompt and watch generative visuals respond.
5. As an admin, I can review and delete AI session logs from the CMS.

### Phase 4: Polish, QA, and Launch Readiness (Status: Not Started)

#### Brand Polish:
- Clients strip with frosted chips (Nike, Adidas, Danube, Mashreq, Radisson)
- ISO 9001:2015, ISO 14001:2015, OHSAS 18001:2007 badges as etched crystal
- USGBC member badge with eco green accent
- Light mode variant with adjusted glassmorphism

#### SEO & Metadata:
- Unique titles and descriptions per page
- OpenGraph images for social sharing
- XML sitemap generation
- Robots.txt configuration
- Structured data (JSON-LD) for services and portfolio

#### Analytics & Logging:
- Basic pageview tracking (Google Analytics or Plausible)
- Backend structured logging for API errors
- Performance monitoring (response times, error rates)

#### Security & Hardening:
- Rate limiting on AI endpoints (10 requests/minute per IP)
- URL validation in CMS (prevent XSS via image URLs)
- HTML sanitization for user-generated content
- Custom 404 and 500 error pages
- Security headers (CSP, X-Frame-Options)

#### Final Testing:
- Testing Agent E2E suite
- Lighthouse performance audit (target: 90+ score)
- Cross-browser testing (Chrome, Safari, Firefox, Edge)
- Mobile responsiveness and touch target sizes (44x44px minimum)
- Load testing for AI endpoints

**User Stories:**
1. As a visitor, I can browse on mobile smoothly with accessible touch targets.
2. As a searcher, I can discover service pages with rich snippets in Google.
3. As a stakeholder, I can view a portfolio case study in a clean, glass tile.
4. As an admin, I can export a CSV of portfolio entries.
5. As a visitor, I can switch to light mode while maintaining legibility.

## Implementation Steps (Detailed)

### Backend:
1. ✅ Define Pydantic models with UUID and timezone-aware timestamps
2. ✅ Implement AI integration with Gemini 2.0 Flash
3. Define ContentPage, Service, PortfolioItem, ClientLogo, ContactSubmission models
4. Create CRUD routes under /api prefix
5. Ensure all routes use Pydantic response models
6. Maintain CORS configuration
7. Keep server binding to 0.0.0.0:8001

### Frontend:
1. Install dependencies: `yarn add three @react-three/fiber @react-three/drei framer-motion @studio-freight/lenis`
2. Update index.css with design tokens from design_guidelines.md
3. Add Google Fonts (Unbounded, Inter) to index.html
4. Set up React Router with all page routes
5. Create Layout component with glass navigation
6. Build Hero with 3D split-screen pylon scene
7. Implement all 7+ service pages with unique features
8. Create Portfolio with scrollytelling and masonry
9. Build Contact form with Shadcn components
10. Develop CMS admin screens
11. Add data-testid to all interactive elements

### Content:
1. Call Vision Agent for placeholder images (4 categories: hero, fabrication, portfolio, services)
2. Integrate provided MIM logo into navigation
3. Create seed data script for initial services and portfolio items
4. Populate client logos (Nike, Adidas, Danube, Mashreq, Radisson)

### Testing:
1. After Phase 2 completion: Call Testing Agent for full frontend/backend testing
2. Fix all issues from high → low priority before Phase 3
3. After Phase 3 completion: Call Testing Agent for regression testing
4. Address all bugs before Phase 4

## Current Progress

### ✅ Completed:
- Phase 1: Core AI POC
  - Gemini 2.0 Flash integration via Emergent LLM key
  - /api/ai/test endpoint functional
  - Error handling implemented
  - Tested with curl successfully

### 🔄 In Progress:
- Phase 2: V1 App Development (just starting)

### ⏳ Next Actions (Immediate):
1. Install frontend dependencies (three, @react-three/fiber, @react-three/drei, framer-motion, @studio-freight/lenis)
2. Apply design tokens to index.css
3. Add Google Fonts to index.html
4. Set up React Router for multipage navigation
5. Integrate MIM logo and create glass navigation
6. Build Hero section with 3D pylon scene
7. Call Vision Agent for placeholder images
8. Create backend models and CRUD endpoints
9. Build first service page (Indoor LED)
10. Test and iterate

## Success Criteria

### Phase 1 (✅ COMPLETED):
- ✅ /api/ai/test returns valid Gemini text reliably with graceful error handling
- ✅ Tested with simple and complex prompts
- ✅ Error states handled properly

### Phase 2 (Target):
- Multipage site loads with 3D hero, all 7+ service pages, portfolio grid, contact form
- CMS-driven copy and portfolio management working
- All interactive elements have data-testid attributes
- No console errors on page load
- Design tokens applied consistently (digital cyan, fabrication orange, eco green)
- Glassmorphism aesthetic throughout

### Phase 3 (Target):
- "Whisper Your Mind" demo returns creative text and drives visible WebGL reaction
- Admin authentication and protected routes working
- Enhanced 3D interactions (Pixel Peep, Weather Simulator)
- Performance optimized (lazy loading, adaptive DPR)

### Phase 4 (Target):
- E2E tests from Testing Agent pass
- Lighthouse score 90+
- Accessible contrast ratios (WCAG AA)
- Mobile-responsive with proper touch targets
- SEO optimized with metadata and structured data

## Design Token Reference (Quick Access)

**Colors:**
- Background: #050A14 (void blue) → #121212 (charcoal) gradient
- Digital Cyan: #00F0FF (primary interactive, tech elements)
- Fabrication Orange: #FF6B00 (structural CTAs, construction elements)
- Eco Green: #00FF94 (sustainability badges)
- Text Primary: #FFFFFF (white)
- Text Secondary: #E0E0E0 (light grey)
- Glass Surface: rgba(255,255,255,0.05)
- Glass Border: rgba(255,255,255,0.15)
- Glass Blur: 25px

**Typography:**
- Headings: 'Unbounded', sans-serif (600, 700, 800 weights)
- Body: 'Inter', sans-serif (300, 400, 500 weights)

**Key Classes:**
- Container: `max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8`
- Glass Panel: `bg-[var(--glass-bg)] border border-[var(--glass-border)] backdrop-blur-[var(--glass-blur)]`
- Hover Effect: `hover:bg-white/8 hover:shadow-[0_12px_40px_rgba(0,0,0,0.45)] transition-colors duration-200`
