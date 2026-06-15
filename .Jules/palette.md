## 2026-06-15 - [A11y and Semantic Refactor]
**Learning:** Adding full keyboard support (role, tabIndex, onKeyDown) and semantic ARIA states (aria-pressed, aria-expanded) is critical for parity with professional IDEs. Standardizing on semantic Tailwind variables instead of hardcoded hex codes ensures long-term theme consistency and accessibility.
**Action:** Always implement `focus-visible:ring-2` alongside `outline-none` and ensure icon-only buttons have explicit `aria-label` attributes. Use `accent-intel` as the primary interactive brand color.
