## 2026-07-02 - [Accessibility & Theme Consistency]
**Learning:** Hardcoded hex colors in components like `FileTree` and `MessageBubble` prevent full theme support and create visual inconsistencies. Many icon-only buttons lacked ARIA labels and keyboard focus states.
**Action:** Always use semantic Tailwind tokens (`bg-surface-card`, `text-accent-intel`, etc.) instead of hex codes. Ensure every interactive element has a `role`, `tabIndex`, and `onKeyDown` handler for keyboard parity.

## 2026-07-02 - [Branding Consistency]
**Learning:** The application is transitioning from "GIDE" to "RapidForge". Mixing these names in the UI creates user confusion.
**Action:** Use the `RW_APP_NAME` constant from `src/constants/app.ts` for all brand references in components to ensure a single source of truth for the app identity.
