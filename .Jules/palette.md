## 2026-06-21 - [Semantic Theme & Rebranding]
**Learning:** Rebranding from GIDE to RapidForge requires a multi-component audit to ensure consistency. Semantic tokens in Tailwind 4 make theme-wide adjustments much cleaner than hex codes.
**Action:** Always prefer semantic variables (bg-surface-base, text-accent-intel) over hardcoded hex values to support future theme changes.

## 2026-06-21 - [Keyboard Accessibility]
**Learning:** Removing default browser outlines with `outline-none` is common for "cleaner" UI but breaks keyboard navigation.
**Action:** Always provide `focus-visible:ring-2` or similar when using `outline-none`.
