## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2025-01-24 - [Application DoS via Unbounded WebSocket Arrays]
**Vulnerability:** Found a memory exhaustion and Application DoS risk in `backend/server.js` where the `update-room-state` event accepted an `elements` payload without verifying it was an array or enforcing a maximum size limit.
**Learning:** WebSocket payloads from clients are untrusted input. If a payload is expected to be an array and stored in memory, a malicious client could send an extremely large array or a non-array structure (like a massive string) that causes excessive memory allocation, leading to server crashes or degraded performance for all users.
**Prevention:** Always validate the structure and size of incoming WebSocket payloads. For expected arrays, use `Array.isArray()` and enforce strict `.length` bounds before processing or storing the data.
