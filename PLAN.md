# Market Genius VIP Landing Page — Build Plan

Target reference: `https://vip.boomingbulls.com/` (single landing page focus, no extra sub-pages).

## Architecture Decisions
- **Responsive Layout without `DeviceContext`**: Use Tailwind CSS breakpoints (`lg:grid-cols-[1fr_480px]`, `order-*`, `hidden lg:block`) instead of JS resize/orientation listeners.
- **Simple English ↔ Hindi Translation**: Keep a lightweight `lang` state (`"en" | "hi"`) in `LanguageContext.tsx` paired with `src/utils/Lang.tsx` (`HI_TEXT` + `translate()`), exposed via `useLanguage()` (`{ lang, toggleLang, tr }`).
- **Theme & Background in `src/index.css`**:
  - Color tokens: `--night: #120A2A`, `--plum: #1C1140`, `--card: #211442`, `--card2: #2A1B5C`, `--line: rgba(174, 145, 255, 0.21)`, `--pink: #FF59B6`, `--violet: #9065FF`, `--ink: #F7F3FF`, `--muted: #CFC4EE`.
  - Cosmic background: radial magenta/violet glows, subtle grid lines, starfield dots, and bottom cityscape silhouette.
  - Fonts: `Unbounded` (headings) and `Manrope` (body) loaded in `index.html`.

---

## Step-by-Step Checklist

### Step 1: Global Theme, Cosmic Background & Page Shell
- [x] Update `index.html` with title and `Unbounded` + `Manrope` Google Fonts
- [x] Update `src/index.css` with color tokens, cosmic background layers, gradient button styles, and marquee keyframes
- [x] Set up `src/App.tsx` with simple `lang` state (`"en" | "hi"`)
- [x] Set up `src/pages/Landing.tsx` with `max-w-[1340px]` container and 2-column desktop / 1-column mobile grid
- [x] Create `src/utils/Lang.tsx` with English → Hindi translation map (`HI_TEXT` + `translate()`)

### Step 2: Header, Marquee Ticker & Footer
- [x] Update `src/components/Header.tsx` (fix `/headerIcon.webp` path, eyebrow + title styling, `हिन्दी में देखें` / `English` toggle)
- [x] Create `src/components/MarqueeTicker.tsx` (continuous scrolling announcement bar)
- [x] Update `src/components/Footer/Footer.tsx`:
  - [x] `Stay close to the community` heading
  - [x] 2-column Instagram cards (`Anish Singh Thakur`, `Booming Bulls`) with QR placeholders/assets
  - [x] 3-column social & support cards mapped from `websiteData`
  - [x] 3-column bottom footer (Market Genius app badges, Explore, Legal) + Booming Bulls Academy credit & disclaimer

### Step 3: Middle Section — Left Column (`src/components/landing/`)
- [x] `MarketTabs.tsx` — 4-tab pill bar (`FOREX`, `CRYPTO`, `INDIAN MARKET`, `PROP FIRM`) UI
- [x] `HeroCard.tsx` — Hero copy, subtle gold SVG line-chart graphic, and 3 quick-action pills (`Free Telegram`, `Zuperior`, `Exness`)
- [x] `BenefitsGrid.tsx` — 2×2 `VIP Exclusive Benefits` card grid + scroll anchor CTA
- [x] `StepsAccordion.tsx` — 3-step interactive accordion:
  - [x] Step 1: `Open your trading account` (`Exness` / `Zuperior` toggle, `New Registration`, expandable `Change Partner` guide + copy button)
  - [x] Step 2: `Fund your account` ($15+ deposit links)
  - [x] Step 3: `Apply in the Market Genius app` (checklist + Android/iOS store links)
- [x] `ZoomCard.tsx` — Dashed-border `Join the Zoom sessions with Anish Sir` card

### Step 4: Middle Section — Right Sticky Sidebar (`src/components/sidebar/`)
- [x] `VipStatusCard.tsx` — Broker radio toggle + masked MT5 account & email inputs with `Show` toggles
- [x] `HelpCard.tsx` — WhatsApp support card
- [x] `LiveTradesCard.tsx` — `VIP trades, posted live` preview card with hover overlay

### Step 5: Hindi Translation Data & Responsive Polish
- [ ] Verify all strings in `src/utils/Lang.tsx` match the final UI copy
- [ ] Verify desktop + mobile layout alignment and interactive states
- [ ] Run `npm run build` and `npm run lint` to confirm zero errors
