
## 2026-05-27 - Prevent misleading affordances and secure destructive actions
**Learning:** Visual hover states and pointer cursors on non-interactive elements confuse users and degrade usability. Custom toggle states (like icon buttons used as tabs/tools) are often invisible to screen readers without `aria-pressed`. Unprotected destructive actions (like clearing a canvas) lead to accidental data loss.
**Action:** Remove `cursor: pointer` and hover styles from decorative/informational UI elements. Always use `aria-pressed` on custom toggle components. Protect actions that clear user data with a confirmation dialog.
