## 2024-05-24 - Icon-only Buttons Need ARIA Labels
**Learning:** Found several icon-only buttons (like Previous/Next frame, Options, and Toolbar tools) using Material UI's `IconButton` component that didn't have `aria-label` attributes. While `Tooltip` provides hover context for sighted users, it's not enough for screen reader accessibility natively without an `aria-label` directly on the interactive element. This is a common accessibility issue specifically in this app's components, where tooltips are assumed to handle all accessibility needs.
**Action:** Always add explicit `aria-label` attributes to `IconButton` components, even if they are wrapped in a `Tooltip`. Also, ensure icon-only buttons always have a `Tooltip` for visual clarity.

## 2024-05-24 - Confirmation Dialogs for Destructive Actions
**Learning:** Actions that permanently remove user data, such as "Clear frame", were executing immediately upon clicking the toolbar icon. This could lead to accidental data loss and frustration, especially since there is no undo functionality yet.
**Action:** Always implement a confirmation step (e.g., using a non-blocking UI component like MUI `Dialog` rather than `window.confirm`) for destructive actions. Ensure the safest option (like "Cancel") is the default focused element (`autoFocus`) to prevent accidental keyboard confirmations.
