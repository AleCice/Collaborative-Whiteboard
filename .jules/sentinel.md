## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2026-05-27 - [Application DoS via WebSocket Payload]
**Vulnerability:** Found an Application DoS vulnerability in `backend/server.js` where the `update-room-state` event did not validate the size or type of the `elements` payload, allowing an attacker to send an arbitrarily large array (or non-array object) leading to memory exhaustion and server crash.
**Learning:** WebSocket event handlers that accept client-provided data must strictly validate the data type (e.g., using `Array.isArray`) and enforce size or length limits to prevent DoS attacks through excessive memory consumption.
**Prevention:** Always validate client payloads, particularly arrays, using `Array.isArray(payload)` and size constraints like `payload.length <= MAX_LIMIT` before processing or storing them.
