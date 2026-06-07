## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2024-06-07 - [Application DoS via Unvalidated WebSocket Arrays]
**Vulnerability:** Found missing validation on the `elements` array payload in the `update-room-state` event, allowing arbitrarily large or non-array inputs.
**Learning:** WebSocket inputs intended to be processed as arrays must be strictly validated for type (`Array.isArray`) and length constraints. Missing checks can lead to application DoS (memory exhaustion) or crashes if array methods are called on non-array payloads.
**Prevention:** Always validate array inputs from clients. Enforce reasonable maximum size limits (e.g., `elements.length > 10000`) before processing or storing the data.
