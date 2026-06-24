# Component Assessment

Design-system component exercise for **Midi Health** — built from the [Mini Design System (Figma)](https://www.figma.com/design/d5WFt9X6jLiN8KBXknaaXJ/Copy-of-Mini-Design-System).

Three deliverables in one app:

| # | Deliverable | Tab in app |
|---|-------------|------------|
| 1 | **Button** — full Figma matrix (6 hierarchies × 5 states × 4 sizes × icon modes) | `Button` |
| 2 | **Selectable Pill** — toggle chip on Button foundation, Figma component set | `Selectable Pill` |
| 3 | **Mini UI** — symptom selection card using real components | `Mini UI` (default) |

> **Preview:** add screenshots to `docs/screenshots/` — see [screenshot guide](./docs/screenshots/README.md).

## Quick start

**Requirements:** Node.js 18+

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

Other scripts:

```bash
npm run build    # production build
npm run preview  # preview production build
npm run lint     # ESLint
```

## Screenshots

Add PNGs to `docs/screenshots/` before submitting (see [docs/screenshots/README.md](./docs/screenshots/README.md)):

| File | What to capture |
|------|-----------------|
| `mini-ui.png` | Mini UI tab — symptom card with a few pills selected |
| `button-showcase.png` | Button tab — full matrix (scroll to show Primary section) |
| `selectable-pill.png` | Selectable Pill tab — 6×4 component matrix |

## Figma

| Resource | Link |
|----------|------|
| Source design system (Button) | [Copy of Mini Design System](https://www.figma.com/design/d5WFt9X6jLiN8KBXknaaXJ/Copy-of-Mini-Design-System?node-id=3287-427074) |
| Selectable Pill component set | [Selecatble pill](https://www.figma.com/design/d5WFt9X6jLiN8KBXknaaXJ/Copy-of-Mini-Design-System?node-id=26553-622) |
| Your Figma file | _Add your link here before submission_ |

## Project structure

```
src/
├── components/
│   ├── Button/              # Base button from Figma Buttons/Button
│   ├── SelectablePill/      # Toggle pill — extends Button
│   ├── SymptomsCard/        # Mini UI card composition
│   └── index.ts             # Barrel exports
├── pages/
│   ├── ButtonShowcase.tsx
│   ├── SelectablePillShowcase.tsx
│   └── SymptomSelection.tsx
└── tokens/
    ├── primitives.css       # Colors, spacing, typography
    ├── semantic.css         # Purpose-based aliases
    └── components/          # Button, pill, card tokens
figma-export/                # Static HTML layouts for Figma import
docs/screenshots/            # Demo screenshots for README
```

## Design approach

**Token pipeline:** Figma primitives → CSS custom properties → component CSS modules.

- No hard-coded colors in components — values live in `src/tokens/`
- Components compose, not duplicate: `SelectablePill` wraps `Button`; `SymptomsCard` uses both
- CSS Modules for scoped styles; variant/state via class names + tokens
- Accessible defaults: `aria-pressed`, `aria-busy`, `aria-current`, focus rings, disabled states

## Components

### Button

```tsx
import { Button } from './components/Button'

<Button hierarchy="primary" size="md" isLoading>
  Continue
</Button>
```

**Props:** `hierarchy`, `size`, `iconLeading`, `iconTrailing`, `iconOnly`, `isLoading`, `disabled`

**Hierarchies:** `primary` · `secondary` · `secondary-on-brand` · `tertiary` · `link-color` · `link-gray`

**Sizes:** `sm` · `md` · `lg` · `xl`

### Selectable Pill

Built on `Button` (`hierarchy="tertiary"`) with pill-specific tokens (full border-radius, toggle behavior).

```tsx
import { SelectablePill } from './components/SelectablePill'

// Label only (Mini UI)
<SelectablePill selected={on} onSelectedChange={setOn}>
  Brain fog
</SelectablePill>

// Figma component set (leading icon + close)
<SelectablePill leadingIcon closeIcon selected={on} onSelectedChange={setOn}>
  Brain fog
</SelectablePill>
```

**Props:** `selected`, `onSelectedChange`, `size`, `variant` (`outline` | `soft`), `leadingIcon`, `closeIcon`, `isLoading`, `disabled`, `iconOnly`

**States (Figma):** Default · Selected · Focus · Loading · Disabled

### SymptomsCard (Mini UI)

Composes `SelectablePill` + `Button` — title, 6 multi-select pills, primary CTA disabled until selection.

```tsx
import { SymptomsCard } from './components/SymptomsCard'

<SymptomsCard />
```

## Tech stack

- React 19 + TypeScript
- Vite 8
- CSS Modules + design tokens (no Tailwind / UI library)

## Publishing this repo

When ready to submit:

1. Create a **public** GitHub repo named e.g. `component-assessment`
2. Push this project (without `node_modules/` or `dist/`)
3. Add demo screenshots to `docs/screenshots/`
4. Add your Figma file link in this README
5. Share repo URL with the assessment team

```bash
git init
git add .
git commit -m "Component assessment — Button, Selectable Pill, Mini UI"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/component-assessment.git
git push -u origin main
```

## License

Assessment submission — all rights reserved unless otherwise agreed with Midi Health.
