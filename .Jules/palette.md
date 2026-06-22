## 2024-05-24 - Icon-only Buttons Need ARIA Labels
**Learning:** Found several icon-only buttons (like Previous/Next frame, Options, and Toolbar tools) using Material UI's `IconButton` component that didn't have `aria-label` attributes. While `Tooltip` provides hover context for sighted users, it's not enough for screen reader accessibility natively without an `aria-label` directly on the interactive element. This is a common accessibility issue specifically in this app's components, where tooltips are assumed to handle all accessibility needs.
**Action:** Always add explicit `aria-label` attributes to `IconButton` components, even if they are wrapped in a `Tooltip`. Also, ensure icon-only buttons always have a `Tooltip` for visual clarity.

## 2024-10-26 - Destructive Action Confirmation
**Learning:** Found that the "Clear frame" action in the toolbar immediately wiped the canvas without warning. This is a critical usability issue for high-effort actions that cannot be undone. Users could accidentally click the trash icon and lose all their work.
**Action:** Always wrap highly destructive actions (like clearing a canvas or deleting a project) in a confirmation dialog. Use existing MUI `Dialog` components for a non-blocking experience, and ensure `autoFocus` is applied to the safest, least destructive option (e.g., the 'Cancel' button) to prevent accidental keyboard triggers.
