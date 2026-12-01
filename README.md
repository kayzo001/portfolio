# Behind the Door — Alae Bajoudi's AI/ML portfolio

**Live:** https://portfolio-neon-gamma-50.vercel.app

An immersive, scroll-driven portfolio. Visitors stand in front of a closed door, scroll to open it, walk into a
low-poly developer room, approach the computer and **enter the monitor**, which becomes **ALAE OS**: an
interactive desktop containing the portfolio.

The desktop on the 3D monitor is the real HTML desktop, not a texture or a screenshot. Each frame it is mapped onto
the screen with a CSS perspective transform, so entering the screen is one continuous shot with no cut.

## Tech stack

Next.js 15 (App Router) · React 19 · TypeScript · Three.js · React Three Fiber · drei · @react-three/postprocessing · GSAP ScrollTrigger ·
Tailwind CSS 4 · Zustand · Lucide React. Frontend only: no backend, database or external APIs.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm run start        # serve the production build
npm run typecheck    # tsc --noEmit
npm run lint         # eslint
```

Requires Node 18.18+ (tested on Node 26).

## Architecture

```
src/
  app/                 layout, page, global styles (theme CSS variables)
  components/
    Portfolio.tsx      root: scroll track, 3D canvas, desktop overlay, capability checks
    scene/             3D world: Hallway, Door, Room, Desk, Monitor, Lighting,
                       CameraController (camera + screen projection), materials (shared)
    desktop/           ALAE OS: Desktop, Wallpaper, StatusBar, DesktopIcon, Dock, Window, WindowManager, Notification
    apps/              the nine applications + shared UI bits
    ui/                ScrollIndicator, SkipIntro, LoadingScreen, FallbackPortfolio (screen-reader text version)
  config/              ALL content and tuning: portfolio, projects, skills, experience, education,
                       scene, applications, themes
  stores/              experienceStore (scroll/active state), desktopStore (windows), settingsStore (persisted)
  lib/                 camera math, animation helpers, terminal interpreter, synthesized audio, device checks
  hooks/               useScrollProgress (GSAP ScrollTrigger), useReducedMotion, useIsMobile
```

**How the intro works**

1. A tall invisible scroll track (`scene.ts → scrollLengthVh`) sits behind a fixed WebGL canvas.
2. `useScrollProgress` (GSAP ScrollTrigger) writes the normalized 0–1 progress into a plain mutable object, so scrolling
   never re-renders React.
3. `CameraController` smooths that value every frame and drives everything from it: camera position and orientation
   along a Catmull-Rom path, door angle, lights, monitor boot. Because everything comes from scroll position, scrolling
   back plays it in reverse.
4. It also projects the four corners of the monitor screen to pixels and gives the desktop overlay a `matrix3d`
   homography, so the real desktop sits exactly on the screen. The final camera distance is calculated from the
   monitor size, field of view and viewport aspect ratio, so at progress 1 the screen fills the viewport and the
   transform equals the identity.
5. At that point the desktop becomes interactive, page scroll is locked, and the WebGL loop stops (`frameloop="never"`).
   "Back to room" in the status bar unlocks the page and scrolls back.

## Editing your content

Everything is in `src/config/`. Empty fields and empty lists hide that section or show a deliberate empty state.

| File | What |
|---|---|
| `portfolio.ts` | name, title, intro, interests, availability, **email**, location, photo, GitHub/LinkedIn, **resume path**, certifications |
| `projects.ts` | project list (empty for now). Categories and technology filters are built from it automatically |
| `skills.ts` | skill categories. A starter list is included, so edit it to match your real skills |
| `experience.ts` | jobs and internships (timeline) |
| `education.ts` | degrees and coursework |

- **CV:** put the PDF at `public/resume/Alae_Bajoudi_CV.pdf` and set `resume.file = "/resume/Alae_Bajoudi_CV.pdf"`.
- **Photo:** put it at e.g. `public/assets/profile.jpg` and set `profile.photo = "/assets/profile.jpg"`.
- **Project images:** put them under `public/projects/<slug>/` and reference them as `/projects/<slug>/thumb.jpg`.

Example project:

```ts
{
  slug: "chest-xray-classifier",
  title: "Chest X-ray Classifier",
  category: "Deep Learning",
  year: "2026",
  description: "CNN that detects pneumonia from chest X-rays.",
  thumbnail: "/projects/chest-xray-classifier/thumb.jpg",
  technologies: ["PyTorch", "ResNet", "Grad-CAM"],
  problem: "…", methodology: "…", dataset: "…", architecture: "…",
  results: ["94% test accuracy", "…"],
  screenshots: ["/projects/chest-xray-classifier/1.png"],
  links: { github: "https://github.com/…", demo: "https://…" },
}
```

## Customizing the room and the animation

- **Timing and camera path:** `src/config/scene.ts`. `phases` sets the scroll thresholds, `camera.waypoints` sets
  position and look-at per scroll progress (the last two waypoints are calculated from the monitor), `smoothing` sets
  how quickly the camera follows the scroll, and `scrollLengthVh` sets how much scrolling the whole intro takes.
- **Room layout and sizes:** `scene.ts` (`hallway`, `room`, `door`, `desk`, `monitor`). The monitor's `center`,
  `screenWidth` and `screenHeight` also drive the screen alignment, so the transition stays aligned when you change them.
- **Colours and materials:** `src/config/themes.ts → palette` and `src/components/scene/materials.ts`.
- **Lights:** `src/components/scene/Lighting.tsx`. Light units are physical, so intensities are fairly large numbers.
- **Post-processing and reflections:** `src/components/scene/Effects.tsx` (ambient occlusion, bloom, vignette, procedural reflection environment). Effects only run on desktops with more than 4 CPU cores and a mouse; phones get the lighter scene.
- **Procedural textures:** `src/components/scene/textures.ts` (floor planks, plaster, rug, runner, poster, prints, clock face).
- **Furniture:** `Room.tsx` (bookshelf, window with rain, chair, plants, wall art, training display) and `Desk.tsx`.
- **Desktop look:** wallpapers in `desktop/Wallpaper.tsx`, accent colours and wallpaper list in `config/themes.ts`,
  app list, icons and default window sizes in `config/applications.ts`.

## Accessibility and fallbacks

- "Skip to portfolio" plus direct About / Projects / CV / Contact links are always visible during the intro.
- If the OS asks for reduced motion (or the visitor turns on Reduce motion in Settings), the intro is skipped and the
  desktop opens directly. Settings → "Restart introduction" brings the intro back.
- Without WebGL, the desktop opens directly.
- A server-rendered, visually hidden text version of all content (`FallbackPortfolio`) is always on the page for
  screen readers and search engines.
- While the desktop is shown small on the monitor it is `inert`, so keyboard focus can't get lost inside it.
- Audio is synthesized with WebAudio (no files) and is off until the visitor turns it on.

## Deploying to Vercel

1. Push the folder to a GitHub repository.
2. On vercel.com, choose **Add New → Project**, import the repo, and keep the detected **Next.js** defaults
   (build `next build`, no environment variables).
3. Deploy. Or from the terminal: `npx vercel` and then `npx vercel --prod`.
