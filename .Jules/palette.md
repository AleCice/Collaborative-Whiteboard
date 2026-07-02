## 2024-05-24 - Icon-only Buttons Need ARIA Labels
**Learning:** Found several icon-only buttons (like Previous/Next frame, Options, and Toolbar tools) using Material UI's `IconButton` component that didn't have `aria-label` attributes. While `Tooltip` provides hover context for sighted users, it's not enough for screen reader accessibility natively without an `aria-label` directly on the interactive element. This is a common accessibility issue specifically in this app's components, where tooltips are assumed to handle all accessibility needs.
**Action:** Always add explicit `aria-label` attributes to `IconButton` components, even if they are wrapped in a `Tooltip`. Also, ensure icon-only buttons always have a `Tooltip` for visual clarity.

## 2024-07-02 - Add confirmation dialog for destructive actions
**Learning:** Destructive actions like clearing the entire canvas should not be a single click away, to prevent accidental data loss. Using a non-blocking Material UI `Dialog` enhances the user experience.
**Action:** When adding confirmation dialogs for destructive actions, prefer using existing MUI `Dialog` components over native `window.confirm()`. Ensure the `autoFocus` attribute is placed on the safest, least destructive option (e.g., the 'Cancel' button) rather than the destructive action button to prevent accidental keyboard triggers.
