# iKure WHIMS Triage — Rural Point-of-Care Vitals & Tele-Consult Router

An interactive, 100% client-side clinical vitals triage, NEWS2-inspired risk scoring, and tele-doctor escalation router built for **iKure** (`https://ikuretechsoft.com` | `contactus@ikure.in`).

## Key Features

- **4 Rural West Bengal Clinic Cases:** Sundarbans antenatal screening, Bardhaman T2DM follow-up, Purulia pediatric fever/SpO₂, and Malda NCD wellness camp.
- **Real-Time Vitals & Acuity Engine:** Adjust BP, SpO₂, blood glucose, temperature, and heart rate to recompute `RED` / `AMBER` / `GREEN` triage tiers, SLA windows, and CHW field actions.
- **Vercel Geist Design (Dark Default + Light Mode Toggle):** High-contrast `#000000` / `#0A0A0A` dark mode with one-click light mode toggle and Markdown MD referral export.

## Local Development

```bash
npm install
npm test -- --run
npm run build
```
