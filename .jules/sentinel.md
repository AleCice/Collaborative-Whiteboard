## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2024-06-23 - Prevent WebSocket Application DoS
**Vulnerability:** The `update-room-state` socket listener blindly accepted the `elements` payload without checking if it was an array or its length.
**Learning:** Malicious clients can crash the server or exhaust memory by sending enormous payloads or non-array types (like strings/objects) that the backend blindly sets and broadcasts to everyone else.
**Prevention:** Always validate client-provided payloads intended to be arrays by checking `Array.isArray()` and enforcing a strict `length` limit (e.g., `< 10000`) before storing or processing them.
