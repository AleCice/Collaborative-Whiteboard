## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2026-06-11 - [Application DoS via WebSocket Payload]
**Vulnerability:** Found a lack of array validation and size limits on the `elements` payload in the `update-room-state` WebSocket event in `backend/server.js`.
**Learning:** Client-provided payloads intended to be processed as arrays must be strictly validated for type (e.g., `Array.isArray`) and size/length constraints. Without this, an attacker could send a massive payload causing Application DoS and memory exhaustion.
**Prevention:** Always validate that incoming payload fields intended as arrays are indeed arrays and enforce a strict upper limit on their length.
