## 2026-05-19 - Semantic Theme Integration & Accessibility Patterns
**Learning:** The application was using hardcoded VS Code hex colors (#007acc) which clashed with the new RapidForge brand identity. Standardizing on Tailwind 4 semantic variables (`accent-intel`, `surface-base`, etc.) across core components ensures theme consistency and makes the UI more resilient to design changes.
**Action:** Always prefer semantic theme variables (`text-text-subtle`, `bg-surface-card`) over hardcoded hex values.

**Learning:** Interactive icon-only buttons frequently lacked ARIA labels and clear focus states. Removing default browser outlines with `outline-none` without providing an alternative breaks keyboard navigation.
**Action:** Implement `focus-visible:ring-1 focus-visible:ring-accent-intel/50 outline-none` on all interactive elements. Ensure every icon-only button has an `aria-label` that matches its `title` or functional purpose.

**Learning:** StatusBars in professional IDEs often use subtle border-separated containers (`bg-surface-card` with `border-t`) rather than high-contrast solid brand colors to reduce visual noise during long coding sessions.
**Action:** Apply the `bg-surface-card text-text-primary border-t border-border-subtle` pattern to status bars and bottom panels.
