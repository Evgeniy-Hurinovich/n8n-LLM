# PROJECT_INDEX

## Overview
- Project: `presentation-llm`
- Type: interactive presentation web app
- Stack: Next.js 15, React 19, TypeScript, Tailwind CSS, React Three Fiber/Three.js, Framer Motion

## Quick Start
- Install: `npm install`
- Dev server: `npm run dev`
- Production build: `npm run build`
- Start production server: `npm run start`
- Lint: `npm run lint`

## Root Configuration
- `package.json` - scripts and dependencies
- `next.config.ts` - strict mode and `/favicon.ico -> /icon.svg` rewrite
- `tsconfig.json` - strict TS config and alias `@/* -> ./src/*`
- `tailwind.config.ts` - Tailwind setup
- `postcss.config.mjs` - PostCSS pipeline
- `.gitignore` - ignored files and build output

## Source Map
- `src/app/`
  - `layout.tsx` - root layout
  - `page.tsx` - app entry page
  - `globals.css` - global styles

- `src/components/presentation/`
  - `PresentationShell.tsx`
  - `SlideViewport.tsx`
  - `SlideNavigationRail.tsx`
  - `ProgressIndicator.tsx`
  - `ParallaxLayer.tsx`
  - `ThemeToggle.tsx`
  - `presentation-context.tsx`

- `src/components/slides/`
  - `Slide01Hero.tsx`
  - `Slide02LLM.tsx`
  - `Slide03Compare.tsx`
  - `Slide04Limits.tsx`
  - `Slide05RAG.tsx`
  - `Slide06Agents.tsx`
  - `Slide07N8n.tsx`
  - `Slide08Stack.tsx`
  - `Slide09A2.tsx`
  - `Slide10Outro.tsx`
  - Supporting visuals/backdrops:
    - `HeroMeshBackdrop.tsx`
    - `NeuralNetworkBackdrop.tsx`
    - `NeuralNetworkScene.tsx`
    - `ParticleNetworkBackdrop.tsx`
    - `InteractiveParticlesBackdrop.tsx`
    - `ProtonBackdrop.tsx`
    - `ProtonCanvas.tsx`
    - `slide-chrome.tsx`
    - `slide-shell-bounds-context.tsx`

- `src/components/ui/`
  - `ArchitectureDiagram.tsx`
  - `ComparisonGrid.tsx`
  - `DetailPanel.tsx`
  - `RevealCard.tsx`
  - `TimelineFlow.tsx`
  - `WorkflowNode.tsx`

## Assets
- `public/` - static assets including `icon.svg`

## Notes
- Root `README.md` is not present.
- Project uses modern React/Next versions; keep dependencies aligned when upgrading.
