## 2024-05-19 - Throttle Socket Emissions
**Learning:** High-frequency continuous input events (like drawing on the canvas via `pointermove`) trigger state updates that cause extremely frequent WebSocket emissions (dozens per second), potentially flooding network bandwidth and overwhelming the backend.
**Action:** Implement a throttled emission strategy inside the React component using `useMemo` to maintain a stable reference, ensuring we don't drop the latest state by supporting both leading and trailing edges, and cancelling the throttle on destructive actions.
