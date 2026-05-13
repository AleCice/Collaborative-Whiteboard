
## 2024-05-25 - Avoid Misleading Affordances & Add Confirmations for Destructive Actions
**Learning:** Found that the frame indicator in `Topbar.jsx` had hover states and a pointer cursor despite not being clickable, leading to a misleading affordance. Also, the "Clear frame" action in `Toolbar.jsx` lacked a confirmation step, risking accidental data loss. This highlights the importance of matching visual cues with interactive capabilities and protecting users from unintentional destructive actions.
**Action:** Ensure non-interactive elements do not have hover or cursor styles that imply interactivity. Always implement confirmation dialogs for destructive actions like clearing a canvas to prevent accidental data loss.
