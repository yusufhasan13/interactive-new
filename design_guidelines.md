{
  "meta": {
    "project": "My Inbox Media (MIM) — Elite Architectural Technology",
    "stack": "React (JS) + FastAPI + MongoDB",
    "design_style": "High-End Glassmorphism (2025 Vision) — default dark mode with premium tech aesthetics",
    "audience": ["architects", "retail experience leads", "hospitality and real-estate decision makers", "brand activation teams"],
    "goals": [
      "Showcase duality: heavy steel fabrication + next‑gen LED/AI",
      "Drive qualified demo requests (LED, fabrication, AI activations)",
      "Convey global footprint and ISO/USGBC credibility",
      "Present portfolio with immersive interactions (3D, scrollytelling)"
    ]
  },

  "brand_attributes": ["precision-engineered", "architectural", "sustainable", "immersive", "trustworthy"],

  "color_system": {
    "brand_hex": {
      "void_blue": "#050A14",
      "charcoal": "#121212",
      "fabrication_orange": "#FF6B00",
      "digital_cyan": "#00F0FF",
      "eco_green": "#00FF94",
      "snow": "#E0E0E0",
      "pure_white": "#FFFFFF"
    },
    "semantics": {
      "background": "#050A14",
      "surface": "rgba(255,255,255,0.05)",
      "border_glass": "rgba(255,255,255,0.15)",
      "text_primary": "#FFFFFF",
      "text_secondary": "#E0E0E0",
      "accent_primary": "#00F0FF",
      "accent_secondary": "#FF6B00",
      "success": "#00FF94",
      "warning": "#FFB020",
      "danger": "#FF4D4D"
    },
    "gradients": {
      "base_bg": {
        "note": "Analogous, mild gradient. Keep under 20% viewport coverage per Gradient Restriction Rule.",
        "css": "background: linear-gradient(160deg, #050A14 0%, #0A1220 45%, #121212 100%);"
      },
      "led_accent_band": {
        "css": "background: linear-gradient(90deg, rgba(0,240,255,0.20) 0%, rgba(0,255,148,0.18) 60%, rgba(255,107,0,0.15) 100%);",
        "usage": "decorative section dividers, hero overlay ribbons; never on text-heavy blocks"
      }
    },
    "tailwind_tokens_override": {
      "instructions": "Add these CSS custom properties to :root and .dark in src/index.css, replacing defaults.",
      "css": """
@layer base {
  :root {
    --background: 220 56% 4%; /* #050A14 */
    --foreground: 0 0% 100%;
    --card: 220 56% 6%;
    --card-foreground: 0 0% 100%;
    --popover: 220 56% 6%;
    --popover-foreground: 0 0% 100%;
    --primary: 184 100% 50%; /* digital cyan */
    --primary-foreground: 220 56% 4%;
    --secondary: 22 100% 50%; /* fabrication orange */
    --secondary-foreground: 0 0% 100%;
    --muted: 0 0% 15%;
    --muted-foreground: 0 0% 80%;
    --accent: 156 100% 50%; /* eco green */
    --accent-foreground: 220 56% 4%;
    --destructive: 0 87% 62%;
    --destructive-foreground: 0 0% 98%;
    --border: 0 0% 15%;
    --input: 0 0% 20%;
    --ring: 184 100% 50%;
    --radius: 0.75rem;
    /* Custom glass tokens */
    --glass-bg: rgba(255,255,255,0.05);
    --glass-border: rgba(255,255,255,0.15);
    --glass-blur: 25px;
    --noise-opacity: 0.06;
  }
  .dark { /* keep same values for default theme which is dark */ }
}
      """
    }
  },

  "typography": {
    "headings": {
      "family": ["Unbounded", "Rajdhani", "Montserrat"],
      "selected": "Unbounded",
      "color": "#FFFFFF",
      "weights": [600,700,800]
    },
    "body": {
      "family": ["Inter", "Manrope"],
      "selected": "Inter",
      "color": "#E0E0E0",
      "weights": [300,400,500]
    },
    "load": {
      "google_fonts": "<link href=\"https://fonts.googleapis.com/css2?family=Unbounded:wght@600;700;800&family=Inter:wght@300;400;500;600&display=swap\" rel=\"stylesheet\">",
      "apply_css": "body { font-family: 'Inter', system-ui, -apple-system, sans-serif; } .font-display { font-family: 'Unbounded', sans-serif; }"
    },
    "scale": {
      "h1": "text-4xl sm:text-5xl lg:text-6xl font-display tracking-tight",
      "h2": "text-base md:text-lg font-semibold font-display",
      "h3": "text-lg md:text-xl font-display",
      "body": "text-sm md:text-base",
      "small": "text-xs text-muted-foreground"
    }
  },

  "layout_and_grid": {
    "container": "max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8",
    "grid_system": [
      "Mobile: single column with generous 24–32px vertical rhythm",
      "Tablet: 6-col grid (gap-6)",
      "Desktop: 12-col grid (gap-8)"
    ],
    "sections": {
      "hero": "full-screen min-h-[80vh] relative overflow-hidden bg-[radial-gradient(1200px_600px_at_20%_10%,rgba(0,240,255,0.08),transparent),linear-gradient(160deg,#050A14_0%,#0A1220_45%,#121212_100%)]",
      "services": "py-16 md:py-24 backdrop-blur-[var(--glass-blur)]",
      "portfolio": "py-16 md:py-24",
      "fabrication": "py-16 md:py-24 bg-[#0A0F18]",
      "footer": "py-16 border-t border-[var(--glass-border)] bg-[#0B0F17]"
    }
  },

  "glassmorphism": {
    "panel_class": "bg-[var(--glass-bg)] border border-[var(--glass-border)] backdrop-blur-[var(--glass-blur)] shadow-[0_10px_30px_rgba(0,0,0,0.35)]",
    "hover_effect": "hover:bg-white/8 hover:shadow-[0_12px_40px_rgba(0,0,0,0.45)] transition-colors duration-200",
    "lens_interaction": {
      "desc": "On hover, card subtly sharpens the background while zooming 1.02x",
      "css": "group relative overflow-hidden before:content-[''] before:absolute before:inset-0 before:backdrop-contrast-125 before:scale-105 before:opacity-0 group-hover:opacity-100 group-hover:before:opacity-100 group-hover:before:scale-105 duration-200 ease-out"
    }
  },

  "motion": {
    "principles": [
      "Animate transform and opacity only",
      "150–250ms durations; ease-out for entrances, ease-in for exits",
      "Respect prefers-reduced-motion"
    ],
    "libraries": {
      "framer_motion": "npm i framer-motion",
      "r3f": "npm i three @react-three/fiber @react-three/drei",
      "lenis_smooth_scroll": "npm i @studio-freight/lenis"
    },
    "examples_js": {
      "button_hover": "<Button data-testid=\"primary-cta-button\" className=\"group relative\">\n  <span className=\"transition-opacity duration-200 group-hover:opacity-0\">Explore</span>\n  <span className=\"absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-cyan-300\">Explore →</span>\n</Button>",
      "fade_in_view": "import { motion } from 'framer-motion';\n<motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.22, ease: 'easeOut' }} />"
    }
  },

  "components": [
    {
      "name": "Top Navigation",
      "base": "navigation-menu.jsx",
      "component_path": "./components/ui/navigation-menu",
      "class": "fixed top-0 inset-x-0 z-40 bg-[var(--glass-bg)] backdrop-blur-[var(--glass-blur)] border-b border-[var(--glass-border)]",
      "items": ["Services", "Portfolio", "VR", "Sustainability", "About", "Contact"],
      "states": ["active underline decoration-cyan-400/60", "hover text-white"],
      "testid": "main-nav-link-{section}"
    },
    {
      "name": "Hero Split 3D Slider",
      "base": "custom",
      "description": "Left: wireframe pylon; Right: glowing LED pylon; draggable vertical slider reveals transformation",
      "structure": [
        "Left panel: <Canvas> R3F wireframe geometry, orbit disabled, slow auto-rotate",
        "Right panel: emissive PBR with bloom (drei/EffectComposer)",
        "Middle handle: glass pill with cyan/orange dual glow"
      ],
      "micro": "Handle enlarges on hover; panels parallax subtly on cursor",
      "testid": "hero-3d-slider"
    },
    {
      "name": "Service Card (Glass)",
      "base": "card.jsx",
      "component_path": "./components/ui/card",
      "class": "group rounded-2xl p-6 md:p-8 bg-[var(--glass-bg)] border border-[var(--glass-border)] backdrop-blur-[var(--glass-blur)] hover:bg-white/8 transition-colors duration-200",
      "icon": "lucide-react",
      "states": ["default", "hover lens", "focus-visible ring-2 ring-cyan-400/50"],
      "testid": "service-card-{slug}",
      "content": "Title, spec badges (e.g., P1.5, IP65), short description, CTA"
    },
    {
      "name": "Masonry Portfolio",
      "base": "custom + shadcn/hover-card for previews",
      "class": "columns-1 sm:columns-2 lg:columns-3 gap-5 [column-fill:balance]",
      "item_class": "mb-5 overflow-hidden rounded-xl border border-[var(--glass-border)] bg-white/[0.03] backdrop-blur-[10px]",
      "hover": "img:scale-105 saturate-125 transition-transform duration-200",
      "testid": "portfolio-item-{slug}"
    },
    {
      "name": "Weather Simulator",
      "base": "switch.jsx + slider.jsx",
      "controls": ["Sandstorm intensity", "Rain", "Direct sun angle"],
      "testid": "weather-simulator-toggle",
      "note": "Applies uniforms to R3F outdoor scene (IP65 demo)"
    },
    {
      "name": "Pixel Peep Magnifier",
      "base": "popover.jsx",
      "desc": "Hold/hover to see pixel pitch at 2x–8x with grid overlay",
      "testid": "pixel-peep-activator"
    },
    {
      "name": "Video Glass Section",
      "base": "aspect-ratio.jsx + card.jsx",
      "desc": "Industrial loops (welding, CNC) with frosted overlay copy",
      "testid": "fabrication-video-section"
    },
    {
      "name": "Toast (sonner)",
      "base": "sonner.jsx",
      "desc": "Use for demo booking confirmations",
      "testid": "toast-success",
      "path": "./components/ui/sonner"
    },
    {
      "name": "Skeleton States",
      "base": "skeleton.jsx",
      "desc": "Use for portfolio loading and 3D area fallbacks",
      "testid": "loading-skeleton"
    }
  ],

  "three_js_scenes": {
    "hero_pylon_scaffold": """
// app/components/hero3d/HeroPylon.js (example scaffold - JS)
import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stage, MeshTransmissionMaterial } from '@react-three/drei';

function WirePylon(){
  const ref = useRef();
  useFrame((_,d)=>{ if(ref.current) ref.current.rotation.y += d*0.15; });
  return (
    <mesh ref={ref}>
      <cylinderGeometry args={[0.6, 0.9, 3.2, 14, 1, true]} />
      <meshBasicMaterial color="#0ff" wireframe transparent opacity={0.6} />
    </mesh>
  );
}

function EmissivePylon(){
  return (
    <mesh>
      <cylinderGeometry args={[0.7, 1, 3.2, 64]} />
      <meshStandardMaterial color="#0A0F18" emissive="#00F0FF" emissiveIntensity={1.6} metalness={0.8} roughness={0.2}/>
    </mesh>
  );
}

export default function HeroPylon(){
  return (
    <div className=\"relative grid grid-cols-2\" data-testid=\"hero-3d-slider\">{/* Split panels */}
      <Canvas className=\"h-[60vh]\" data-testid=\"r3f-left\"> <Suspense fallback={null}><Stage><WirePylon/></Stage></Suspense> <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} /> </Canvas>
      <Canvas className=\"h-[60vh]\" data-testid=\"r3f-right\"> <Suspense fallback={null}><Stage><EmissivePylon/></Stage></Suspense> <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} /> </Canvas>
      {/* Draggable handle implementation left to main agent */}
    </div>
  );
}
""",
    "outdoor_led_weather": "Use uniforms for wind/sand/rain particle systems. Tie Switch and Slider values via Zustand store (or simple React state).",
    "vr_pano": "Load equirectangular textures with THREE.TextureLoader; use <mesh scale={[-1,1,1]}> with sphereGeometry and inside-out normals for a 360 pano background."
  },

  "micro_interactions": {
    "buttons": {
      "style": "Iconic / Action-First",
      "class": "relative rounded-xl px-5 py-3 bg-cyan-500/20 text-white border border-cyan-300/30 shadow-[0_0_0_1px_rgba(0,240,255,0.15)_inset,0_6px_20px_rgba(0,240,255,0.15)] transition-colors duration-200 hover:bg-cyan-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400",
      "sizes": {
        "sm": "text-sm px-3 py-2",
        "md": "text-base px-5 py-3",
        "lg": "text-lg px-6 py-3.5"
      },
      "variants": {
        "primary": "bg-cyan-400/20 border-cyan-300/40 hover:bg-cyan-400/25",
        "secondary": "bg-orange-400/15 border-orange-300/30 hover:bg-orange-400/20",
        "ghost": "bg-transparent border-white/10 hover:bg-white/5"
      }
    },
    "cards": "Group hover lens effect: scale-[1.01] will-change-transform",
    "scroll": "Subtle parallax using transform: translateY with requestAnimationFrame or framer-motion value transforms"
  },

  "responsive_breakpoints": {
    "mobile_first": true,
    "tailwind": ["sm: 640px", "md: 768px", "lg: 1024px", "xl: 1280px", "2xl: 1536px"]
  },

  "accessibility": {
    "contrast": "Maintain AA contrast for text on glass panels (use text-white or text-[#E0E0E0])",
    "focus": "Always visible focus outlines (ring-2 ring-cyan-300/60)",
    "keyboard": "Ensure all sliders/switches navigable; provide aria-labels",
    "reduced_motion": "Respect prefers-reduced-motion and disable auto-rotate in 3D",
    "testing_ids": "Every interactive element and key info requires data-testid in kebab-case (e.g., data-testid='contact-cta-button')."
  },

  "states": {
    "loading": "Use ./components/ui/skeleton; show 3D canvas fallback placeholders",
    "empty": "Neutral glass card with icon from lucide-react and guidance text",
    "error": "Glass panel with border-red-500/40 and retry button with data-testid='retry-button'"
  },

  "pages_and_sections": {
    "hero": {
      "layout": "Split-screen R3F + draggable handle",
      "cta": "Primary: Book a Demo; Secondary: View Portfolio",
      "elements": ["Ticker with global locations", "Badges: ISO certified, USGBC member"],
      "testids": ["hero-title", "hero-primary-cta-button", "hero-secondary-cta-button"]
    },
    "services": {
      "cards": [
        "Indoor LED (P1.5–P2.5) — include Pixel Peep",
        "Outdoor LED & Digital Facades (IP65) — include Weather Simulator",
        "Interactive AI Activations — 'Whisper Your Mind' badge",
        "VR & Immersive Environments — 360 pano",
        "Steel Fabrication & Manufacturing",
        "Wayfinding & Architectural Signage"
      ]
    },
    "portfolio": {
      "style": "Horizontal scrollytelling section followed by masonry",
      "interaction": "Trackpad/scroll snaps via scroll-snap-x mandatory; keyboard arrow support"
    },
    "fabrication": {
      "video": "Looped industrial footage with glass overlay copy; use <AspectRatio> and controls hidden",
      "badges": "ISO, sustainability, global plants"
    },
    "clients": {
      "list": ["Nike", "Adidas", "Danube", "Mashreq Bank", "Radisson"],
      "note": "Display in frosted chips with subtle glow on hover"
    },
    "contact": {
      "form": "Name, Email, Country, Interest; shadcn form components; toast on submit",
      "calendar_hint": "If scheduling, use shadcn calendar.jsx"
    }
  },

  "component_path": {
    "button": "./components/ui/button",
    "card": "./components/ui/card",
    "switch": "./components/ui/switch",
    "slider": "./components/ui/slider",
    "popover": "./components/ui/popover",
    "navigation_menu": "./components/ui/navigation-menu",
    "hover_card": "./components/ui/hover-card",
    "skeleton": "./components/ui/skeleton",
    "aspect_ratio": "./components/ui/aspect-ratio",
    "calendar": "./components/ui/calendar",
    "toast_sonner": "./components/ui/sonner"
  },

  "icons": {
    "library": "lucide-react",
    "examples": ["Cpu", "Building2", "ScanFace", "Sun", "CloudRain", "Wind", "Leaf"]
  },

  "testing_data_testid": {
    "schema": "role-kebab-case naming, always present on buttons, links, inputs, menus, messages",
    "examples": [
      "data-testid=\"main-nav-link-services\"",
      "data-testid=\"portfolio-item-nike-flagship\"",
      "data-testid=\"weather-simulator-toggle\"",
      "data-testid=\"pixel-peep-activator\"",
      "data-testid=\"contact-form-submit-button\""
    ]
  },

  "code_scaffolds_js": {
    "nav_import": "import { NavigationMenu } from './components/ui/navigation-menu';",
    "button_import": "import { Button } from './components/ui/button';",
    "sonner_setup": "import { Toaster, toast } from './components/ui/sonner';\n// <Toaster richColors position=\"top-right\" />\n// toast.success('Request received', { description: 'We\'ll reach out soon.' });",
    "lucide": "import { Cpu, Building2 } from 'lucide-react';"
  },

  "libraries_and_setup": {
    "install": [
      "npm i three @react-three/fiber @react-three/drei",
      "npm i framer-motion",
      "npm i @studio-freight/lenis",
      "npm i lucide-react"
    ],
    "usage_notes": [
      "Prefer Canvas fallbacks with Skeletons",
      "Do not block main thread; lazy load heavy 3D"
    ]
  },

  "image_urls": [
    {
      "category": "architecture_hero",
      "description": "Premium night city LED facade for hero or portfolio banners",
      "urls": [
        "https://images.unsplash.com/photo-1606152538677-b109214355bf?auto=format&q=85",
        "https://images.unsplash.com/photo-1584259432417-0c14b5d40817?auto=format&q=85",
        "https://images.unsplash.com/photo-1568342015936-a276ff022824?auto=format&q=85",
        "https://images.unsplash.com/photo-1644594542110-61e918d1e941?auto=format&q=85"
      ]
    },
    {
      "category": "fabrication_industrial",
      "description": "Industrial welding/CNC loops and stills for fabrication section",
      "urls": [
        "https://images.unsplash.com/photo-1582489851864-4b4bddaf6a1b?auto=format&q=85",
        "https://images.unsplash.com/photo-1563689177722-66bc476a296e?auto=format&q=85",
        "https://images.unsplash.com/photo-1602857287858-10d4088d24e4?auto=format&q=85",
        "https://images.unsplash.com/photo-1584629515478-fb1a573e5f41?auto=format&q=85"
      ]
    },
    {
      "category": "backup_stock_pexels",
      "description": "Alternative editorial-friendly assets",
      "urls": [
        "https://images.pexels.com/photos/3693051/pexels-photo-3693051.jpeg",
        "https://images.pexels.com/photos/4957793/pexels-photo-4957793.jpeg"
      ]
    }
  ],

  "security_and_performance": {
    "video": "Use muted loop playsInline; provide poster; lazy load",
    "images": "Prefer next-gen formats (webp/avif) via CDN params when possible",
    "3d": "Use dpr={[1,2]} and adaptiveDPR; suspend heavy assets"
  },

  "light_mode_support": {
    "note": "Keep glassmorphism but shift to deep cool grays and off-white surfaces; accents remain cyan/orange/green (toned down)",
    "quick_override": "html:not(.dark) { --background: 0 0% 98%; --foreground: 0 0% 8%; --card: 0 0% 100%; --border: 0 0% 86%; --glass-bg: rgba(0,0,0,0.06); --glass-border: rgba(0,0,0,0.12); }"
  },

  "instructions_to_main_agent": [
    "1) Update src/index.css tokens with color_system.tailwind_tokens_override.css",
    "2) Inject typography.load.google_fonts in index.html and apply font classes",
    "3) Build Top Navigation using navigation-menu.jsx with glass styles and data-testid per item",
    "4) Implement Hero Split 3D (three_js_scenes.hero_pylon_scaffold) and draggable handle; ensure data-testid on handle and canvases",
    "5) Create Service Cards grid (2/3/3 responsive) using shadcn Card with lens hover and lucide icons; include spec badges",
    "6) Add Weather Simulator (Switch + Slider) wiring values to R3F uniforms; include data-testid per control",
    "7) Add Pixel Peep with Popover and magnifier canvas overlay for indoor LED images",
    "8) Build Portfolio: a) horizontal scrollytelling snaps, b) masonry grid using CSS columns; add Skeletons for loading",
    "9) Fabrication section: video with AspectRatio, glass overlay copy; ensure captions and accessibility",
    "10) VR section: 360 pano background using sphereGeometry inside-out normals; provide device controls",
    "11) Clients strip: frosted chips; hover glow; scroll-snap on mobile",
    "12) Contact form: use shadcn Form/Input/Select/Calendar if scheduling; Sonner toast on submit; every input has data-testid",
    "13) Ensure gradient usage under 20% viewport and never on text-heavy blocks (see restrictions)",
    "14) Add reduced-motion checks and fallbacks to stop auto-rotate and parallax",
    "15) Use only lucide-react icons and never emojis."
  ],

  "references": [
    {
      "title": "Dark Mode Glassmorphism",
      "url": "https://alphaefficiency.com/dark-mode-glassmorphism"
    },
    {
      "title": "Glassmorphism Inspo (Examples/Tricks)",
      "url": "https://superdevresources.com/glassmorphism-ui-inspiration/"
    }
  ],

  "general_ui_ux_design_guidelines_raw": "- You must **not** apply universal transition. Eg: `transition: all`. This results in breaking transforms. Always add transitions for specific interactive elements like button, input excluding transforms\n    - You must **not** center align the app container, ie do not add `.App { text-align: center; }` in the css file. This disrupts the human natural reading flow of text\n   - NEVER: use AI assistant Emoji characters like`🤖🧠💭💡🔮🎯📚🎭🎬🎪🎉🎊🎁🎀🎂🍰🎈🎨🎰💰💵💳🏦💎🪙💸🤑📊📈📉💹🔢🏆🥇 etc for icons. Always use **FontAwesome cdn** or **lucid-react** library already installed in the package.json\n\n **GRADIENT RESTRICTION RULE**\nNEVER use dark/saturated gradient combos (e.g., purple/pink) on any UI element.  Prohibited gradients: blue-500 to purple 600, purple 500 to pink-500, green-500 to blue-500, red to pink etc\nNEVER use dark gradients for logo, testimonial, footer etc\nNEVER let gradients cover more than 20% of the viewport.\nNEVER apply gradients to text-heavy content or reading areas.\nNEVER use gradients on small UI elements (<100px width).\nNEVER stack multiple gradient layers in the same viewport.\n\n**ENFORCEMENT RULE:**\n    • Id gradient area exceeds 20% of viewport OR affects readability, **THEN** use solid colors\n\n**How and where to use:**\n   • Section backgrounds (not content backgrounds)\n   • Hero section header content. Eg: dark to light to dark color\n   • Decorative overlays and accent elements only\n   • Hero section with 2-3 mild color\n   • Gradients creation can be done for any angle say horizontal, vertical or diagonal\n\n- For AI chat, voice application, **do not use purple color. Use color like light green, ocean blue, peach orange etc**\n\n</Font Guidelines>\n\n- Every interaction needs micro-animations - hover states, transitions, parallax effects, and entrance animations. Static = dead. \n   \n- Use 2-3x more spacing than feels comfortable. Cramped designs look cheap.\n\n- Subtle grain textures, noise overlays, custom cursors, selection states, and loading animations: separates good from extraordinary.\n   \n- Before generating UI, infer the visual style from the problem statement (palette, contrast, mood, motion) and immediately instantiate it by setting global design tokens (primary, secondary/accent, background, foreground, ring, state colors), rather than relying on any library defaults. Don't make the background dark as a default step, always understand problem first and define colors accordingly\n    Eg: - if it implies playful/energetic, choose a colorful scheme\n           - if it implies monochrome/minimal, choose a black–white/neutral scheme\n\n**Component Reuse:**\n\t- Prioritize using pre-existing components from src/components/ui when applicable\n\t- Create new components that match the style and conventions of existing components when needed\n\t- Examine existing components to understand the project's component patterns before creating new ones\n\n**IMPORTANT**: Do not use HTML based component like dropdown, calendar, toast etc. You **MUST** always use `/app/frontend/src/components/ui/ ` only as a primary components as these are modern and stylish component\n\n**Best Practices:**\n\t- Use Shadcn/UI as the primary component library for consistency and accessibility\n\t- Import path: ./components/[component-name]\n\n**Export Conventions:**\n\t- Components MUST use named exports (export const ComponentName = ...)\n\t- Pages MUST use default exports (export default function PageName() {...})\n\n**Toasts:**\n  - Use `sonner` for toasts\"\n  - Sonner component are located in `/app/src/components/ui/sonner.tsx`\n\nUse 2–4 color gradients, subtle textures/noise overlays, or CSS-based noise to avoid flat visuals."
}
