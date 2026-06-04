## 2024-06-04 - [Accessibility and Destructive Actions]
**Learning:** Toolbar icons needed `aria-pressed` for screen-reader active states. The clear frame action lacked confirmation which is a destructive action that requires one. A frame index label had incorrect hover states (misleading affordance).
**Action:** Always add `aria-pressed` to toggleable UI elements. Provide confirmation dialogs for destructive whiteboard actions. Ensure non-interactive UI elements do not mimic interactive ones through cursors or hover states.
