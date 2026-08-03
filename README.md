# NovaCorp People Analytics — Attrition & ROI Dashboard

A datathon pitch dashboard reconciling NovaCorp's voluntary attrition costs against three
intervention business cases: the People Investment Programme (PIP), a Fast-Track Promotion
redesign, and an Acquisition Integration programme. Built from the source financial model's
CSV export — every figure traces back to the FY2025 Annual Report or a cited external
benchmark (see the Case Studies and Assumptions sections in-app).

## Stack

- Vite + React + TypeScript
- Tailwind CSS v4 (CSS-first `@theme`, claymorphism design tokens)
- `motion` for spring-based animation
- Recharts + a hand-rolled sensitivity heatmap

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run test     # verify the calculation engine against the source workbook
npm run build    # production build
```

The interactive levers (replacement-cost multiplier, attrition-reduction %, onboarding
cost/head) recompute live via `src/lib/calculations.ts`, which is unit-tested against the
workbook's own base-case and sensitivity-table figures.
