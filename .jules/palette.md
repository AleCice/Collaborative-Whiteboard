## 2024-05-15 - [Prevent Destructive Actions with Confirmation Dialogs]
**Learning:** Destructive actions like clearing the canvas can cause severe data loss if triggered accidentally by a single click. A confirmation dialog provides a critical safety net.
**Action:** Always wrap actions that delete significant user data with an explicit confirmation step (e.g., an MUI `Dialog`), ensuring the user consciously intends to perform the action.

## 2024-05-15 - [Screen-Reader State Awareness for Toolbars]
**Learning:** Icon-only toolbars often fail to communicate the active/selected tool to screen readers, even if visual cues exist.
**Action:** Use `aria-pressed={isActive}` on tool selection buttons (like MUI's `IconButton`) to programmatically announce the selected state to assistive technologies.

## 2024-05-15 - [Avoid Misleading Interactive Affordances]
**Learning:** Elements styled with `cursor: pointer` or hover effects (like background color changes) imply interactivity. If the element is purely informational (like a page indicator), this misleads the user.
**Action:** Strictly reserve pointer cursors and interactive hover states for elements that perform an action or navigation upon interaction.
