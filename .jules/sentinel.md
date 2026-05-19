## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.
## 2024-05-24 - Unvalidated WebSocket Payload Leads to Application DoS
**Vulnerability:** The `update-room-state` WebSocket event handler accepted arbitrary payloads without structural validation, specifically failing to check if `elements` was an array or its length.
**Learning:** Malicious clients could send enormous, deeply nested objects or massive strings in place of the `elements` array, leading to memory exhaustion, CPU spikes during processing/serialization, and eventual Application DoS.
**Prevention:** Always enforce strict type checking (e.g. `Array.isArray`) and size/length constraints on complex data structures received from untrusted clients over WebSockets before processing or storing them in memory.
