## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2024-05-24 - [Application DoS via Unvalidated Array Payloads]
**Vulnerability:** The `update-room-state` socket event handler accepted an `elements` array without validating that it is actually an array or restricting its size. A malicious user could send a massive payload, leading to memory exhaustion and Application DoS on the backend.
**Learning:** WebSocket payloads that are expected to be arrays or large objects must be explicitly validated for type (e.g., `Array.isArray`) and bounded in size. If the length is not capped, an attacker can crash the server by broadcasting excessively large state arrays, especially in real-time collaborative applications.
**Prevention:** Always validate client-provided payloads intended for arrays using `Array.isArray()` and explicitly enforce a maximum length (e.g., `elements.length <= 10000`) before storing or broadcasting them over WebSockets.
