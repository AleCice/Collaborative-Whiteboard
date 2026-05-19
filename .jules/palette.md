## 2024-05-20 - Accessible Active States and Destructive Confirmations
**Learning:** Icon-only tool buttons that change color on selection often fail to communicate their active state to screen readers. Destructive actions like "Clear Frame" without confirmation lead to accidental data loss.
**Action:** Use `aria-pressed={isActive}` on toggle buttons to ensure screen reader compatibility. Always implement a confirmation dialog (e.g., Material-UI Dialog) for destructive, irreversible actions to protect user data.
