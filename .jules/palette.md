
## 2024-05-17 - Toolbar Accessibility and Destructive Action Safeguards
**Learning:** In toggle button groups (like a drawing toolbar), visual active states alone are insufficient for screen readers. `aria-pressed` must be dynamically tied to the selected state. Furthermore, a simple icon button without a confirmation dialog for a destructive action (like clearing the entire frame) is prone to accidental clicks leading to unrecoverable data loss.
**Action:** Ensure toggle button sets dynamically set `aria-pressed`. Always wrap single-click destructive actions (especially icon-only buttons) with a confirmation step (e.g., MUI Dialog) to prevent accidental data loss.
