## 2026-05-30 - [Theme Consolidation]
**Learning:** Hardcoded hex colors (#007acc, #252526, etc.) were widespread across core chat components, leading to visual inconsistency when the application's primary brand accent (accent-intel) was updated.
**Action:** Always prefer semantic Tailwind variables (e.g., `bg-surface-card`, `text-accent-intel`) over hardcoded hex codes to ensure UI-wide theme consistency and easier future rebranding.

## 2026-05-30 - [Accessibility Best Practices]
**Learning:** Icon-only buttons (Save All, Settings, Toggle Sidebar) frequently lacked `aria-label` attributes, making them inaccessible to screen reader users despite having `title` attributes for tooltips.
**Action:** Ensure all icon-only buttons have explicit `aria-label` and `focus-visible:ring` styles to support both screen readers and keyboard navigation.
