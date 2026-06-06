## 2026-06-06 - [Theming and Accessibility Standardization]
**Learning:** Hardcoded hex colors in the IDE components (like `#007acc` for blue and various dark grays) often conflict with the primary theme variables defined in Tailwind (`accent-intel`, `surface-base`, etc.). Replacing these with semantic variables ensures consistency and easier maintenance. Additionally, `aria-pressed` is critical for toggle buttons to communicate state correctly to assistive technologies.

**Action:** Always prefer semantic Tailwind variables over hardcoded hex codes. Ensure every icon-only button has an `aria-label` and interactive elements have visible focus states using `focus-visible:ring-1`.
