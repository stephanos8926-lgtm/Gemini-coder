## 2026-05-23 - [Keyboard Accessibility in FileTree]
**Learning:** Icon-only buttons and tree structures in this app often lack ARIA labels and keyboard navigation support (Tab/Enter), making them inaccessible to screen readers and power users.
**Action:** Always provide `aria-label` to icon-only buttons and implement `onKeyDown` with `tabIndex={0}` for interactive tree nodes to ensure full keyboard operability.

## 2026-05-23 - [Semantic Theming over Hardcoded Hex]
**Learning:** The app uses a Tailwind 4 theme with semantic variables (e.g., `accent-intel`), but many components still use hardcoded VS Code blue (#007acc) or dark grey hex codes.
**Action:** Prefer semantic variables like `text-accent-intel` or `bg-surface-card` to maintain theme consistency and allow for easier future branding updates.
