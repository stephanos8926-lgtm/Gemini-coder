## 2026-05-30 - Accessibility and Semantic Theming Standardized
**Learning:** Hardcoded hex colors and lack of ARIA labels were prevalent. Standardizing on Tailwind semantic variables (accent-intel, surface-card, etc.) and mandatory ARIA attributes significantly improves both maintenance and accessibility.
**Action:** Use 'focus-visible:ring-2 focus-visible:ring-accent-intel/50' for all interactive elements and ensure 'aria-pressed' is used for toggle buttons.
