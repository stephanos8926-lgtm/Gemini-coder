## 2025-05-14 - Standardizing Accessibility for IDE Controls
**Learning:** Toggle buttons (Sidebars, Terminal, Feature Toggles) must use `aria-pressed` to communicate their state to screen readers. Relying solely on visual changes or `title` attributes is insufficient. Additionally, interactive items in tree views or lists (like FileTree) must implement `role="button"`, `tabIndex={0}`, and `onKeyDown` handlers (supporting Enter/Space) for full keyboard operability.

**Action:** Always include `aria-pressed` on toggle states and ensure `focus-visible` rings have sufficient contrast against their specific background color (e.g., use `ring-white/50` on dark accent backgrounds).

## 2025-05-14 - Semantic Token Refinement
**Learning:** Hardcoded hex colors (e.g., #2a2d2e) for hover states lead to inconsistent UI across components. Defining semantic tokens like `surface-hover` and `accent-primary` in the base theme ensures a unified "build mode" aesthetic.

**Action:** Audit components for hardcoded hex values and migrate them to semantic Tailwind variables defined in `src/index.css`.
