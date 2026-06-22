## 2026-06-22 - Branding Consistency and Accessibility
**Learning:** Inconsistent branding (e.g., "GIDE" vs "RapidForge") can create a fragmented user experience. Aligning with centralized constants like `RW_APP_NAME` is crucial for maintainability.
**Action:** Always check `src/constants/app.ts` for the source of truth regarding application naming and ensure all UI components use it or its designated brand name.

**Learning:** When applying `focus-visible` styles in a dark theme, `ring-accent-intel/50` provides a visible but subtle indicator that matches the brand without being jarring.
**Action:** Use a consistent focus ring color across all interactive elements to improve keyboard navigation.
