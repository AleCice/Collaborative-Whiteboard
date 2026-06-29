## 2024-05-24 - Icon-only Buttons Need ARIA Labels
**Learning:** Found several icon-only buttons (like Previous/Next frame, Options, and Toolbar tools) using Material UI's `IconButton` component that didn't have `aria-label` attributes. While `Tooltip` provides hover context for sighted users, it's not enough for screen reader accessibility natively without an `aria-label` directly on the interactive element. This is a common accessibility issue specifically in this app's components, where tooltips are assumed to handle all accessibility needs.
**Action:** Always add explicit `aria-label` attributes to `IconButton` components, even if they are wrapped in a `Tooltip`. Also, ensure icon-only buttons always have a `Tooltip` for visual clarity.

## 2024-05-24 - Confirm Destructive Actions
**Learning:** Destructive actions, such as clearing a canvas or frame that cannot be undone, should have a confirmation step to prevent accidental loss of data. When implementing these, it's critical to ensure keyboard accessibility by placing `autoFocus` on the safe (Cancel) option so a stray Enter press doesn't accidentally trigger the destructive action.
**Action:** Always add a confirmation dialog (e.g., MUI `Dialog`) for non-reversible destructive actions, and ensure the cancel option receives initial focus.
