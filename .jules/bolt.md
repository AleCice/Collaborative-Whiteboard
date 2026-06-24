
## 2024-05-18 - [Throttle High-Frequency WebSocket Emissions]
**Learning:** High-frequency continuous input events (like drawing on the canvas via `pointermove`) can flood the network bandwidth and overwhelm the backend CPU if emitted via WebSocket on every tick.
**Action:** Always implement a throttle (e.g., 50ms) for high-frequency WebSocket emissions. For collaborative drawing apps, place the throttle logic directly inside the local state updater (e.g., `setPagesData(prev => ...)`) to guarantee access to the freshest `prev` state, and implement both leading and trailing edges to ensure no state updates are missed. Always clear pending throttles on destructive actions (like clearing the page) to prevent trailing emits from restoring ghost data.
