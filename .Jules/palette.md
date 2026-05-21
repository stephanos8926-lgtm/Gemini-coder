## 2026-05-21 - Theme Consistency & Accessibility
**Learning:** The app uses a semantic Tailwind 4 theme (accent-intel, surface-card, etc.), but many legacy components still use hardcoded VS Code-like hex colors. Migrating these to semantic tokens improves visual cohesion and theme support. Additionally, icon-only buttons frequently lack ARIA labels.
**Action:** Always prefer semantic tokens over hardcoded hex colors and ensure every icon-only button has an aria-label and clear focus-visible state.
