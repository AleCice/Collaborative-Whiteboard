## 2024-05-24 - Icon-only Buttons Need ARIA Labels
**Learning:** Found several icon-only buttons (like Previous/Next frame, Options, and Toolbar tools) using Material UI's `IconButton` component that didn't have `aria-label` attributes. While `Tooltip` provides hover context for sighted users, it's not enough for screen reader accessibility natively without an `aria-label` directly on the interactive element. This is a common accessibility issue specifically in this app's components, where tooltips are assumed to handle all accessibility needs.
**Action:** Always add explicit `aria-label` attributes to `IconButton` components, even if they are wrapped in a `Tooltip`. Also, ensure icon-only buttons always have a `Tooltip` for visual clarity.

## 2024-10-25 - Confirmation Dialogs for Destructive Actions
**Learning:** The "Clear frame" action previously deleted all canvas contents immediately without warning. This is a destructive action that can cause unrecoverable data loss. For critical, irreversible actions like this, a confirmation dialog is strictly necessary. Additionally, the safest, non-destructive option (e.g., "Cancel") must be auto-focused to prevent accidental confirmation via keyboard.
**Action:** Always wrap destructive UI actions (like clearing, deleting) in a confirmation dialog (e.g., MUI `Dialog`) and set `autoFocus` on the safest/cancel option.
