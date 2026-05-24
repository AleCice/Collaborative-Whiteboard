## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2026-05-24 - [Unbounded Array Payload DoS in WebSockets]
**Vulnerability:** The `update-room-state` socket event accepted an arbitrary `elements` array without validating its type or bounding its size, creating a risk for Application DoS and memory exhaustion.
**Learning:** High-frequency, unauthenticated or real-time event endpoints (like WebSocket handlers) can be trivially abused by sending massive payloads (e.g., arrays with millions of elements) which consume disproportionate memory on the server.
**Prevention:** Client-provided payloads intended to be processed or stored as arrays must be strictly validated using `Array.isArray()` and constrained by a hard maximum length (e.g., `elements.length <= 10000`).
