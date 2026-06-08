## 2024-06-09 - Add confirmation dialog to destructive clear action
**Learning:** Destructive actions without confirmation dialogs lead to a poor user experience, especially in collaborative environments where users might accidentally lose their work or work done by others.
**Action:** Always wrap destructive or irreversible actions (such as clearing a page or deleting a document) in a confirmation dialog (e.g., using MUI Dialog) to ensure users actively intend to perform the action.
