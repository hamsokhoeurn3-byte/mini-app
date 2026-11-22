# Project memory

## Product intent & audience

- User initially requested cloning an existing Bolt-hosted preview site (`hamsokkhoeurn-blip-t-4sx0.bolt.host`). Site content/topic is unknown — assistant could not retrieve it.
- Awaiting user clarification on what the site/app is and what the target mini app should do.

## Brand personality & voice

- Production-quality, beautiful, non-cookie-cutter designs expected (per global instructions referenced in `.bolt/prompt`).

## Visual design & UX direction

- No design specifics inferred yet. Awaiting site description or fresh app spec.

## Decisions, constraints & rationale

- Stack confirmed via template: Vite + React (JSX), Tailwind CSS, React hooks, Lucide React icons. No extra UI/icon/theme packages unless explicitly requested.
- Imports use `@/` path alias → `src/`.
- Hard constraint: Bolt-hosted preview URLs (`.bolt.host`) are not fetchable from the assistant environment. To clone/replicate a site, the user must describe it or provide screenshots/content.

## Open questions & assumptions

- What is the source site about (topic, pages, features, color scheme)?
- Should the assistant build a faithful clone or a fresh app inspired by it?
- What functionality should the resulting mini app include?
- Assuming the project name "blip" is incidental from the URL; not confirmed.

## Real business facts (from the TOS website — use these, never invent)

- Brand: TOS Travel Agency (System Tos Travel Agency), Krong Siem Reap, Cambodia. Logo = blue globe + plane (`public/logo-full.png`, `logo-mark.png`).
- Contact: WhatsApp/Telegram/WeChat +855 87 762 902, phone +855 71 605 2026, hamsokhoeurn3@gmail.com, Telegram @SOKHOURRN_HAM. All in `src/lib/brand.ts`.
- Catalog = Siem Reap only (tours, hotels, tuk-tuk/car/bike/bus transport). Loaded by migration `002_real_tos_catalog.sql`. No Koh Rong / Phnom Penh listings.
- Requests only: no payment is taken; TOS confirms availability and the final price first.
- Bookings are private: devices read their own via `get_my_bookings(ids)`; never re-enable public SELECT on `bookings`.
