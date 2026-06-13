## 2024-05-18 - Destructive Action Confirmation & Active State Accessibility
**Learning:** The "Clear frame" action instantly deleted all content without warning, leading to potential accidental data loss. Additionally, tool buttons lacked proper screen reader indication of their active state.
**Action:** Always wrap destructive actions (like clearing a canvas) in an accessible confirmation dialog (e.g., MUI `Dialog`) to prevent accidental data loss. Ensure icon-only buttons acting as toggles use `aria-pressed={isActive}` so screen readers accurately announce their state.
