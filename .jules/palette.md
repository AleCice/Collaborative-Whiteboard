## 2024-06-25 - Prevent Accidental Data Loss with Confirmation Dialogs
**Learning:** Destructive actions with immediate effect, such as clearing a collaborative whiteboard frame, can lead to severe user frustration and data loss if triggered accidentally (e.g., misclick near other tools).
**Action:** Always wrap highly destructive UI elements (like "Clear All", "Delete") with a confirmation mechanism, such as an accessible modal Dialog, detailing the consequences before the action executes.
