## 2026-07-07 - Standardizing Semantic UI Tokens
**Learning:** Hardcoded hex colors and legacy branding ("GIDE") were scattered across core UI components (StatusBar, Header, ChatPanel, MessageBubble), leading to visual inconsistency and making theme updates difficult. Using Tailwind's semantic tokens (surface-base, accent-intel, etc.) ensures the app respects the central design system and improves maintainability.
**Action:** Always audit for hardcoded colors when touching UI components and replace them with semantic variables from index.css.

## 2026-07-07 - Improving Async Feedback for One-Click Actions
**Learning:** Action buttons like "Fix Build Error" that perform long-running async operations without immediate visual feedback can lead to multiple clicks and user frustration.
**Action:** Implement loading states (spinners) and disable buttons during async operations to provide immediate confirmation of the action.
