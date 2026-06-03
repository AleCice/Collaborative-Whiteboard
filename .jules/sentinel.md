## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.
## 2024-06-04 - [Fix Application DoS via Missing Payload Validation]
**Vulnerability:** The backend WebSocket handler for `update-room-state` accepted array payloads without validating their type or size constraints.
**Learning:** Client-provided payloads intended to be processed as arrays must be strictly validated. Missing validation could lead to Application DoS and memory exhaustion if a malicious client sends extremely large payloads.
**Prevention:** Implement strict type validation (e.g., `Array.isArray`) and enforce reasonable size/length limits before assigning such payloads to server state or broadcasting them.
