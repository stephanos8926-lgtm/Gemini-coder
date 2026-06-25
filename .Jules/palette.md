## 2026-06-25 - [Semantic Tokens and Accessibility]
**Learning:** Hardcoded hex colors in a Tailwind 4 project lead to styling debt and inconsistent themes. Moving to semantic tokens (e.g., \`bg-surface-base\`) ensures consistency and allows for future theme changes (like high contrast modes). Interactive elements without \`role="button"\` or \`tabIndex\` are invisible to keyboard users.

**Action:** Always prefer CSS-variable-backed semantic tokens over raw hex codes. Ensure every icon-only button has an \`aria-label\` and interactive custom elements implement keyboard listeners (\`onKeyDown\`).
