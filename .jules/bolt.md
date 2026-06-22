## 2024-06-22 - [Throttling High-Frequency Socket Emits]
**Learning:** Continuous input events like pointer moves in collaborative environments create high-frequency socket emissions, which can quickly flood network bandwidth and cause backend CPU spikes without meaningful user benefit.
**Action:** Always wrap `socket.emit` calls linked to continuous input inside a throttler with leading and trailing edge support, ensuring that the final state is eventually captured without overwhelming resources.
