# AIML Student Club — Mechanical Engineering, MNNIT Allahabad (React)

The official React + Vite + Tailwind CSS web portal for the **AIML Student Club**, Department of Mechanical Engineering, MNNIT Allahabad — bridging classical mechanical engineering (thermodynamics, fluid mechanics, CAD, dynamics) with Machine Learning, Physics-Informed Neural Networks (SciML), Robotics, and IIoT prognostics.

## Highlights & Features

- **Obsidian Glassmorphism & Theme Switcher**: Opens in sleek obsidian dark glass mode (`#040406`) with a persistent Light / Dark Glass toggle.
- **Interactive 3D Visuals**: Hero neural mesh canvas with a real-time 3D rotating wireframe icosahedron, pointer-reactive 3D perspective card tilt (`useTilt3D`), and perspective floor grid.
- **Upcoming Events & Flagship Hackathon**: Features **Peer Mentoring Classes: Python to Physics-Informed ML** and **Mech-AI Hackathon 2026** (`03 Dec 2026 • 6-Hour Sprint`) with interactive schedule/syllabus modals and live event publishing.
- **Club Moments & 3D Lab Canvas**: Draggable/zoomable 3D spatial showcase with built-in **`+ Add Image`** uploader supporting local image files (client-side resized JPEG) or image URLs persisted in `localStorage`.
- **5 Core Research Domains & Live Simulator**: Interactive domain selector and HTML5 canvas visualizer spanning Physics-Informed ML (SciML), Robotics & Autonomous Systems, Predictive Maintenance (IIoT), Generative Design (3D lattice), and Vision in Manufacturing.
- **Projects & Hackathon Problem Tracks**: Showcases club builds (**AI Assisted Document Processing**, **AI Time Table Builder & Resource Optimizer**) plus 6 applied ML & mechanical engineering hackathon problem tracks with category filtering and search.
- **Direct Learning Resources Hub**: Direct access to curated MIT/Stanford/NPTEL/Fast.ai courses, NASA/CWRU/UCI/ABC engineering datasets, MathWorks MATLAB Onramps, and YouTube playlists inside modal directories.
- **Department Team Directory**: Guided by 7 Faculty Mentors in Mechanical Engineering (including Prof. Rajeev Srivastava, Head, Mechanical Engineering Department) and 10 Student Coordinators.

## Tech Stack & Structure

- **React 19** + **Vite 6** + **Tailwind CSS 3** + **Lucide React**
- `src/App.jsx` — Root layout, theme state, custom moments persistence, modals, and toasts
- `src/components/` — Modular section components (`Navbar`, `HeroSection`, `EventsSection`, `MomentsCanvasSection`, `DomainsSection`, `ProjectsSection`, `ResourcesSection`, `TeamSection`, `Footer`, `Modal`, `ToastContainer`)
- `src/data/clubData.js` — Events, moments, core research domains, projects, mentors, coordinators, and direct learning resources
- `src/assets/` — Optimized artwork and moment images
- `src/utils/` & `src/hooks/` — 3D projection helpers, client-side image compression, and pointer 3D tilt hook
- `.github/workflows/deploy.yml` — Automated GitHub Pages build & deploy workflow

## Getting Started Locally

```bash
npm install
npm run dev
```

To build and preview the production bundle:

```bash
npm run build
npm run preview
```
