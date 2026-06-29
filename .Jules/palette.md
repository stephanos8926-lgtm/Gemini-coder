## 2026-06-29 - [Semantic Theming & ARIA Standardization]
**Learning:** Found widespread use of hardcoded hex colors (#007acc, #252526, etc.) which bypassed the Tailwind 4 semantic theme. Icon-only buttons lacked ARIA labels, and interactive blocks like thoughts/tool-calls lacked `aria-expanded` states.
**Action:** Migrated ChatPanel and MessageBubble to use `bg-surface-card`, `text-accent-intel`, and `border-border-subtle`. Standardized `aria-label` and `focus-visible` rings across all core components.
