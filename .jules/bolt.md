
## 2024-06-17 - Throttled WebSocket Emits
**Learning:** High-frequency continuous input events (like drawing on the canvas via `pointermove`) will flood network bandwidth and overload backend CPU if every single pointer coordinate change triggers a WebSocket emit.
**Action:** Always throttle such continuous event emissions (e.g., 50ms with leading and trailing edges) within a local `useMemo` instance, capturing fresh state dynamically without stale closures, and call the `.cancel()` method to avoid emitting ghost data just before a destructive action like a clear.
