# PROJECT: Behind the Door — immersive AI/ML portfolio

## Specification (summary of the original brief)

**Goal.** A personal portfolio for Alae Bajoudi (AI & ML developer, Master's student) presented as one continuous,
scroll-driven, first-person 3D journey: *closed door → door opens → enter room → approach computer → enter monitor →
interactive desktop (ALAE OS)*. It must not be a conventional landing page. Focus areas: AI, ML, deep learning, data
science, AI software development. No robotics, IoT, Arduino or embedded systems.

**Intro (one persistent 3D scene, scroll-controlled, reversible, no video, no click-to-advance):**

| Progress | Stage |
|---|---|
| 0.00–0.10 | Closed wooden door in a dark hallway: frame, metal handle, "Alae Bajoudi" nameplate, warm light under the door, "Scroll to enter" cue |
| 0.10–0.30 | Door rotates on its real hinge, room light spills into the hallway, camera moves forward |
| 0.30–0.50 | Camera passes through the doorway; room: desk, monitor, keyboard, mouse, chair, lamp, mug, notebook, bookshelf with books, window at night, wall decorations, neural-network art, ML training graph |
| 0.50–0.75 | Approach the desk; monitor wakes with a short boot animation |
| 0.75–0.90 | Camera aligns with the monitor |
| 0.90–1.00 | Screen fills the viewport and becomes the real desktop, with no cut, black frame or loading screen |

**Art direction.** Stylized low-poly, cozy, premium, a little mysterious; warm wood against charcoal walls with subtle
violet light; no neon, cyberpunk or holograms. Palette: bg `#0B0C11`, hallway `#252C3A`, secondary walls `#11141E`,
door `#493A31`, desk `#705044`, violet `#9372FF`, warm `#D3B66C`, desktop `#15172E`, panels `#242741`, text
`#E1DFFF` / `#AEA9CE`.

**Stack.** Next.js App Router, TypeScript, React, Three.js, R3F, drei, GSAP + ScrollTrigger, Tailwind, Zustand,
Lucide. Frontend only, deployable on Vercel.

**ALAE OS.** Wallpaper (original), desktop icons, dock, status bar with clock and date, notifications, windows that
open, close, minimise, maximise, restore, drag, resize and focus with correct z-order, kept inside the viewport.
Apps (only these): About Me, Projects (explorer with categories, search, tech filter, grid/list, detail windows,
**empty until real projects are supplied**), Skills (categories, no percentage bars), Experience (timeline), Education,
Resume.pdf (viewer, download, open in a new tab, empty state), Contact (copy email, links), Terminal (help, about,
projects, skills, experience, education, cv, contact, github, linkedin, date, whoami, clear, exit, plus history,
autocomplete and the easter eggs coffee, hello, matrix, secret, sudo hire-me), Settings (wallpaper, theme, sound,
motion, accent, restart intro, reset; saved in localStorage).

**Non-functional.** Runs well on laptops and phones (low-poly, shared materials, instancing, capped DPR, limited
shadows, rendering paused on the desktop). Responsive across desktop, tablet and mobile. Accessible: skip button,
direct links, keyboard navigation, ARIA, reduced motion, WebGL fallback, screen-reader content. All content kept in
config files with TypeScript types.

**Excluded.** Chatbots or assistants, AI APIs, ML playgrounds or demos, sample projects, robotics/IoT, backend, paid
assets, generic templates.

## Key technical decisions

- **Seamless monitor entry:** the real desktop DOM is mapped onto the 3D screen every frame with a CSS `matrix3d`
  homography (`lib/camera.ts → rectToQuad`). The final camera distance comes from the screen size, FOV and viewport
  aspect, so the homography reaches the identity at progress 1. Viewports with a different aspect ratio than the
  monitor are letterboxed on the screen (contain-fit), so the desktop is never stretched.
- **No re-renders while scrolling:** scroll progress lives in a mutable object read inside `useFrame`. CSS variables
  (`--intro-p`, `--boot`, `--screen-off`) drive the HTML fades.
- **Lighting:** physical light units; one shadow-casting spot light on high-tier devices only.
- **Audio:** synthesized with WebAudio, so there are no sound files. Off by default.

## Progress tracker

### Phase 1 — Foundation
- [x] Repository inspected (empty) and Next.js + TS + Tailwind 4 set up by hand
- [x] Dependencies installed at compatible versions
- [x] Architecture, config files, PROJECT.md

### Phase 2 — 3D environment
- [x] Hallway, door wall with opening, door frame, threshold, light under the door
- [x] Hinged door with panels, handles, nameplate
- [x] Room shell, rug, pendant lamp, bookshelf with instanced books, plants, chair (set aside to keep the path clear)
- [x] Desk, monitor and stand, instanced keyboard, mouse, mug, notebook, desk lamp
- [x] Night window with rain, framed neural network, animated training display
- [x] Lighting

### Phase 3 — Scroll animation
- [x] ScrollTrigger progress, smoothed camera on a Catmull-Rom path with configurable waypoints
- [x] Door rotation, lights tied to the door opening, monitor wake and boot
- [x] Projection of the desktop onto the screen, activation, scroll lock, rendering stopped
- [x] Reverse scrolling and "Back to room"
- [x] Checked in the browser at progress 0, 0.2, 0.36, 0.5, 0.64, 0.8, 0.93, 0.975 and 1 (desktop + mobile)

### Phase 4 — Desktop OS
- [x] Wallpapers (3, light and dark), status bar, icons, dock with indicators, notifications
- [x] Window manager: open, close, minimise, maximise, restore, drag, resize, focus, z-order, clamped to viewport
- [x] Full-screen windows on phones

### Phase 5 — Apps
- [x] All nine apps connected to config, with empty states

### Phase 6 — Polish
- [x] Materials, light tuning, boot sequence, micro-interactions

### Phase 7 — Optimization & accessibility
- [x] DPR caps, quality tier, instancing, shared geometry and materials, rendering stopped when the desktop is active
- [x] Reduced motion (OS and setting), WebGL fallback, skip button and direct links, inert desktop during the intro, sr-only content

### Phase 8 — Testing & deployment
- [x] `tsc --noEmit`, `eslint`, `next build` all pass
- [x] Browser test: intro forward and backward, skip, terminal, window controls, Settings persistence, reduced-motion path, restart intro, mobile layout
- [x] README with setup, configuration and Vercel deployment

### Waiting on content from Alae
- [x] Filled from the CV: profile, email, location, GitHub, languages, CV PDF, 3 projects, experience, education, certifications, skills
- [ ] LinkedIn URL, profile photo (`config/portfolio.ts`)
- [ ] Project thumbnails, screenshots, results and demo links (`config/projects.ts`)
- [ ] Employer name for the Video Editor & Content Manager role (`config/experience.ts`)
