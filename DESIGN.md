# Design System & Styling Guidelines - LEVI Portfolio

This document outlines the core styling system, layout variables, typography, and interactive animation rules of the LEVI portfolio website. Strictly adhere to these guidelines for all future subpages, components, and layout edits to maintain styling consistency.

---

## 1. Visual Theme (Neo-Brutalist & Tactile)

The website uses a high-finish **Neo-brutalist** design system characterized by dark backgrounds, thick outline borders, off-angle tilted containers, and solid offset card shadows instead of soft blurs.

### Core Colors
- **Background / Surface**: `#051424` (Deep slate blue-black)
- **On-Background / On-Surface**: `#d4e4fa` (Light blue-white)
- **Primary / Active Brand**: `#bec6e0` (Light grey-blue)
- **Secondary (Cyan Accent)**: `#4cd7f6` (Neon cyan)
- **Tertiary (Periwinkle Accent)**: `#adc6ff` (Light blue-indigo)
- **Outline / Border**: `#909097` (Cool grey)
- **Outline Variant**: `#45464d` (Dark cool grey)

### Container Levels (Tonal Depth)
- **Surface Lowest**: `#010f1f` (Deepest dark area)
- **Surface Low**: `#0d1c2d` (Cards base background)
- **Surface Container**: `#122131` (Section cards)
- **Surface High**: `#1c2b3c` (Pill tabs / small cards)
- **Surface Highest**: `#273647` (Interactive highlights)

---

## 2. Spacing & Grid System

A fixed-fluid layout system centered in a `1280px` max-width container, adjusting down for mobile viewports.

- **Gutters**: `24px` for grids (`gap-6` or `gap-12`)
- **Outer Margins (Mobile)**: `16px` (`px-4`)
- **Outer Margins (Desktop)**: `32px` / `40px` (`px-8` / `px-10`)
- **Vertical Rhythm**: Base offset of `8px` (`py-2`, `py-4`, `py-8`, `py-12`, `py-24`, `py-40`)
- **Vertical Overlap**: `-32px` (`mt-6 md:mt-overlap-md`) to stagger cards and overlay the footer

---

## 3. Typography pairing

The system uses **Hanken Grotesk** as the primary font for both display headings and body copy, and **JetBrains Mono** for all technical labels and small indicators.

### Typography Tokens (defined in `globals.css`)
- **Display XL** (`.font-display-xl`): `120px` font size, `100px` line height, `-0.05em` letter spacing, `900` weight.
- **Display XL Mobile** (`.font-display-xl-mobile`): `60px` font size, `56px` line height, `-0.04em` letter spacing, `900` weight.
- **Headline Large** (`.font-headline-lg`): `64px` font size, `64px` line height, `-0.03em` letter spacing, `800` weight. (Mobile: `40px`).
- **Headline Medium** (`.font-headline-md`): `40px` font size, `44px` line height, `-0.02em` letter spacing, `800` weight. (Mobile: `28px`).
- **Body Large** (`.font-body-lg`): `18px` font size, `28px` line height, `400` weight.
- **Body Medium** (`.font-body-md`): `16px` font size, `24px` line height, `400` weight.
- **Label Mono** (`.font-label-mono`): `14px` font size, `20px` line height, `505em` letter spacing, `500` weight (uses JetBrains Mono).

---

## 4. Components & Layout Structures

### Tilted Sticker Cards
Cards must use solid thick borders, rounded corners, off-angle base rotations, and heavy solid offset shadows.

```html
<div class="sticker-card bg-surface-container border-4 border-primary p-8 rounded-[2rem] rotate-[-2deg] shadow-[12px_12px_0px_0px_#bec6e0] flex flex-col gap-6 relative">
  <!-- Content -->
</div>
```

- **Card 1 (Left-leaning)**: `rotate-[-2deg]`, Shadow: `#bec6e0` (`shadow-[12px_12px_0px_0px_#bec6e0]`)
- **Card 2 (Right-leaning)**: `rotate-[1deg]`, Shadow: `#004e5c` (`shadow-[12px_12px_0px_0px_#004e5c]`)
- **Card 3 (Centered / Minor-left)**: `rotate-[-1deg]`, Shadow: `#001a42` (`shadow-[12px_12px_0px_0px_#001a42]`)

### Tactile Buttons
Action buttons must utilize a white border and a thick offset black shadow to look like clickable stickers.

```html
<button class="px-12 py-5 rounded-full font-headline-md text-headline-md border-2 border-white shadow-[8px_8px_0px_0px_#000] hover:scale-105 active:scale-95 transition-all bg-secondary-container text-on-secondary-container">
  Action Text
</button>
```

---

## 5. Micro-interactions & Animations

### Floating Icon effect
Any main background asset sticker should float gently in a loop:
- Class: `.float-animation`
- CSS variables: `--rot-start: -5deg`, `--rot-end: 5deg`

### Mouse Move Parallax
Card grids should dynamically translate and rotate based on mouse pointer positioning. Implement this in React pages using the following `useEffect` hook:

```typescript
useEffect(() => {
  const cards = document.querySelectorAll(".sticker-card");
  const handleMouseMove = (e: MouseEvent) => {
    const mouseX = e.clientX / window.innerWidth - 0.5;
    const mouseY = e.clientY / window.innerHeight - 0.5;

    cards.forEach((card, index) => {
      const depth = (index + 1) * 10;
      let rotateBase = -1;
      if (card.classList.contains("rotate-[-2deg]")) rotateBase = -2;
      else if (card.classList.contains("rotate-[1deg]")) rotateBase = 1;

      (card as HTMLElement).style.transform = `translate(${mouseX * depth}px, ${mouseY * depth}px) rotate(${rotateBase + mouseX * 5}deg)`;
    });
  };

  window.addEventListener("mousemove", handleMouseMove);
  return () => window.removeEventListener("mousemove", handleMouseMove);
}, []);
```
