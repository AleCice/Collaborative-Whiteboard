## 2024-05-31 - Add confirmation dialog for destructive actions
**Learning:** In real-time collaborative applications where an "undo" feature is not present, it is critical to provide a confirmation dialog before executing a destructive action like clearing the entire frame, to prevent accidental data loss.
**Action:** Always wrap destructive UI actions with a confirmation dialog or similar safe-guard if there is no way to recover the lost state.
