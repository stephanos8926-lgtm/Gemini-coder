## 2026-06-20 - Accessible Status Bar & Sidebar Toggles
**Learning:** Icon-only buttons in dense UI areas (like StatusBar or Header) require explicit `aria-label` and `aria-pressed` states to ensure screen reader users understand the current toggle status. High-contrast backgrounds (e.g., `bg-accent-intel`) need semi-transparent white focus rings (`focus-visible:ring-white/50`) for optimal visibility.
**Action:** Always synchronize `aria-pressed` with state and use high-contrast focus rings for dark/accented status bars.

## 2026-06-20 - Keyboard Operable File Trees
**Learning:** Interactive list items (files/folders) must implement `role="button"`, `tabIndex={0}`, and `onKeyDown` (Enter/Space) to meet accessibility standards. Relying solely on `onClick` excludes keyboard-only users.
**Action:** Implement full keyboard operability for all custom list-like interactive components.
