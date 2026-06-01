## 2024-06-02 - Throttle High-Frequency WebSockets

**Learning:** Emitting WebSocket events directly inside rapid continuous input handlers like `pointermove` (e.g., drawing on a canvas) can cause application DoS due to network bandwidth flooding and backend CPU overload.
**Action:** Implement a throttle for WebSocket emissions inside the state updater with both leading and trailing edges enabled. Cancel the throttle instance when destructive actions (like clearing) occur to prevent trailing emissions from writing ghost data back to the server.
