## 2026-06-12 - Interactive Component Accessibility
**Learning:** Standardizing focus states with `focus-visible:ring-2 focus-visible:ring-accent-intel/50` and adding `aria-pressed` to toggle buttons significantly improves the keyboard navigation experience and screen reader feedback in the IDE.
**Action:** Always apply these utility classes and ARIA attributes to new interactive elements to maintain high UX standards.

## 2026-06-12 - File Tree Keyboard Operability
**Learning:** Implementing `role="button"`, `tabIndex={0}`, and `onKeyDown` handlers for `Enter` and `Space` keys makes the `FileTree` fully accessible without mouse interaction.
**Action:** Use this pattern for all custom list or tree components that represent interactive items.
