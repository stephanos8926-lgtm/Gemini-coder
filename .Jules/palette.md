## 2026-07-08 - [Semantic Token Pattern & Accessibility]
**Learning:** Standardizing on semantic Tailwind tokens (`surface-card`, `accent-intel`, etc.) significantly reduces visual inconsistency compared to hardcoded hex values. Keyboard navigation must always include high-contrast focus rings (e.g., `focus-visible:ring-white/50` on dark backgrounds).
**Action:** Always prefer semantic tokens over hex codes. Ensure `aria-pressed` and `aria-label` are present on all toggle and icon-only buttons.
