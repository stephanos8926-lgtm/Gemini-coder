## 2026-06-01 - Standardizing Accessibility and Semantic Theming
**Learning:** Hardcoded hex colors and missing ARIA labels are a recurring pattern that hinders theme consistency and screen reader compatibility. Standardizing icon-only buttons with `aria-label` and using semantic Tailwind variables (e.g., `accent-intel`, `surface-card`) ensures a cohesive and accessible experience across the IDE.
**Action:** Always check for `aria-label` on icon buttons and prefer semantic design tokens over hardcoded hex values in all new or refactored components.
