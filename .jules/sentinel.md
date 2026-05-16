## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.
## 2025-02-24 - [Application DoS via Unbounded WebSocket Arrays]
**Vulnerability:** The backend WebSocket handler for `update-room-state` accepted a client-provided `elements` payload without type or length validation.
**Learning:** A malicious client could send a massive or non-array payload for `elements`, causing high memory consumption, CPU exhaustion during parsing/broadcasting, and potentially crashing the Node.js process (Application DoS).
**Prevention:** Always validate client-provided data structures. For array payloads handled in real-time WebSocket events, strictly enforce type checks (`Array.isArray`) and set maximum length constraints appropriate for the application domain (e.g., limit of 5000 elements for a whiteboard drawing).
