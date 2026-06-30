## 2024-05-24 - Icon-only Buttons Need ARIA Labels
**Learning:** Found several icon-only buttons (like Previous/Next frame, Options, and Toolbar tools) using Material UI's `IconButton` component that didn't have `aria-label` attributes. While `Tooltip` provides hover context for sighted users, it's not enough for screen reader accessibility natively without an `aria-label` directly on the interactive element. This is a common accessibility issue specifically in this app's components, where tooltips are assumed to handle all accessibility needs.
**Action:** Always add explicit `aria-label` attributes to `IconButton` components, even if they are wrapped in a `Tooltip`. Also, ensure icon-only buttons always have a `Tooltip` for visual clarity.

## 2024-10-27 - Safe Destructive Actions and Active Tool States
**Learning:** Destructive actions like "Clear Frame" were firing immediately without confirmation. Additionally, toggleable tools lacked active states for screen readers, while visual users could see a blue background.
**Action:** Always wrap destructive UI actions in a confirmation `Dialog`, using `autoFocus` on the safe 'Cancel' button to prevent accidental keyboard triggers. Also, ensure to add `aria-pressed={isActive}` on `IconButton` toggles so screen readers can interpret active selection.
