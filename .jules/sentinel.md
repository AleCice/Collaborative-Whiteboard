## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2024-05-16 - [Application DoS via Unvalidated Array Payloads]
**Vulnerability:** The `update-room-state` socket event handler accepted an `elements` array without validating its type or size. An attacker could send arbitrarily large arrays or other data types, causing memory exhaustion and Application Denial of Service (DoS) by storing massive amounts of data in the backend's in-memory `roomsData` store.
**Learning:** High-frequency, unauthenticated or unvalidated WebSocket events are prime targets for DoS if the payload is directly loaded into memory or broadcasted without strict type and size constraints.
**Prevention:** Always strictly validate client-provided objects and arrays (e.g., `Array.isArray()`) and enforce hard size/length limits before processing or storing them in memory or database.
