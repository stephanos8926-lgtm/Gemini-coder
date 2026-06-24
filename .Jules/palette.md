## 2026-06-24 - Semantic Theme & Accessibility Standardization
**Learning:** Legacy components often contain hardcoded hex colors and lack basic ARIA attributes. Moving these to semantic Tailwind tokens (e.g., `accent-intel`, `surface-card`) while simultaneously adding `focus-visible:ring-2` and `aria-label` ensures both visual consistency and accessibility in a single refactor pass.
**Action:** Always check for hardcoded hex colors (#007acc, #252526, etc.) and replace them with defined theme variables in `src/index.css` to maintain brand alignment and accessibility standards.
