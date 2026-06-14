## 2024-06-14 - Confirm Destructive Actions
**Learning:** In real-time collaborative applications like whiteboards, one-click destructive actions (like "Clear frame") can lead to sudden, unrecoverable data loss for all users in the room. This is a critical usability issue.
**Action:** Always wrap highly destructive, non-undoable actions in a confirmation dialog (e.g., MUI `Dialog`). Ensure the safe, non-destructive option (e.g., 'Cancel') receives `autoFocus` by default to prevent accidental keyboard triggers.
