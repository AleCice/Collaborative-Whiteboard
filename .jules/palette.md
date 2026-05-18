## 2024-05-18 - Misleading Affordances on Non-Interactive Elements
**Learning:** Found that non-interactive UI elements (like frame indicators) displaying a pointer cursor and hover styles mislead users into attempting interaction.
**Action:** Always ensure UI elements avoid misleading affordances; do not apply `cursor: pointer` or hover background changes to elements without an `onClick` or equivalent handler.

## 2024-05-18 - Destructive Action Confirmations
**Learning:** Destructive actions without confirmation (like clearing a collaborative canvas) can lead to accidental data loss in high-stakes environments.
**Action:** Always wrap destructive actions, such as `clear-page` events, with a `window.confirm` dialog or similar confirmation pattern.
