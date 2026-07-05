## 2026-07-05 - Semantic Theming and Keyboard Accessibility
**Learning:** Hardcoded hex colors and missing keyboard listeners are common in rapid prototyping. Migrating to Tailwind semantic variables (e.g., `bg-surface-card`) and adding `onKeyDown` to `role="button"` elements significantly improves both consistency and accessibility without heavy refactoring.
**Action:** Always check for hardcoded hex values in UI components and replace them with the app's semantic tokens. Ensure every interactive element is reachable and triggerable via keyboard.
