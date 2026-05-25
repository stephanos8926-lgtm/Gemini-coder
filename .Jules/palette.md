## 2026-05-25 - [Interactive Component Accessibility & Semantic Theming]
**Learning:** Complex interactive components like FileTree often lack native keyboard support (Enter/Space to trigger) and proper ARIA roles. Additionally, custom renderers (e.g., marked for chat) require manual alignment with Tailwind semantic design tokens to maintain theme consistency.
**Action:** Always implement role="button", tabIndex={0}, and onKeyDown handlers for custom interactive elements. Ensure custom HTML output from libraries is styled using semantic theme variables rather than hardcoded colors.
