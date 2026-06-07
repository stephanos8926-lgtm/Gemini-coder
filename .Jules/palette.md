## 2026-06-07 - Semantic Theme Refactoring
**Learning:** Hardcoded hex values for colors like background (#252526) and borders (#3c3c3c) hinder theme consistency and accessibility. Using semantic Tailwind classes (e.g., bg-surface-card, border-border-subtle) ensures UI parity with modern AI Studio aesthetics and improves maintainability.
**Action:** Always prefer semantic theme variables over hardcoded hex codes for consistent UI and accessibility support.

## 2026-06-07 - Accessibility Essentials
**Learning:** Icon-only buttons without ARIA labels are invisible to screen readers. Interactive elements must include proper labels, toggle states (aria-pressed, aria-expanded), and visible focus indicators (focus-visible:ring) to meet enterprise accessibility standards.
**Action:** Include mandatory ARIA attributes and focus-visible rings for all interactive components.
