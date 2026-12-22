# Dunes — Motion redesign of santichai-profile

**Date:** 2026-12-22
**Status:** Approved in conversation (replace the existing page)
**Source:** Figma "CV Design (Community)", frame `A4 - 1`

## Intent

Turn the dark CV template into the portfolio page itself, with visible
playfulness: parallax, transitions, 3D transforms. Replaces the Instrument look.

## Approaches considered

1. **Replace the home page (picked).** One design to maintain; git keeps the old one.
2. Separate `/cv` route. Leaves the old site intact but means two designs.

## Design

- **Hero.** The Figma dune photo cut along its ridges into four layers that scroll at
  different speeds and lean with the mouse. Black name on the sky, glass contact card
  below the ridge, tall portrait strip on the left. The ridge height is one CSS variable
  (`--ridge`), so dark text never lands on dark dunes.
- **Overview.** Glass cards left (About, Stack, Programming languages), black Work panel
  bleeding off the right edge, with a timeline that draws itself on scroll.
- **Projects.** Cards rotate in; clicking one expands its surface into the dialog.
- **Contact.** The dune scene again, settling into place as the page ends.

## Rules

- Content comes from `data/*.ts`, unchanged. No Certificates card: there is no data for it.
- Dark only; the theme toggle goes. Inter, as in Figma. One accent: the logo yellow.
- Animate only `transform` and `opacity`. Library: `motion`, already installed.
- `prefers-reduced-motion`: no parallax, tilt or reveals; all content visible.
- Tilt and mouse parallax respond to a mouse only, never touch.
- No horizontal scroll at 320px. WCAG AA contrast, checked by `scripts/check-contrast.mjs`.
- The dialog keeps its focus trap, Escape, and focus return.
