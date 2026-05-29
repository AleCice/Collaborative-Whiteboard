## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2024-05-24 - [Application DoS via Unvalidated Array Payload]
**Vulnerability:** The `update-room-state` WebSocket event accepted an `elements` array from the client without validating its type or size, allowing potential Application DoS and memory exhaustion.
**Learning:** Client-provided payloads intended to be processed as arrays must be strictly validated for type (e.g., `Array.isArray`) and size/length constraints.
**Prevention:** Always use `Array.isArray()` and check `.length` against a sensible maximum limit for all array inputs from WebSocket events.
