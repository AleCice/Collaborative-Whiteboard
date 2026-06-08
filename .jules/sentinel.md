## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2024-05-13 - [Application DoS via Unvalidated Array Payloads]
**Vulnerability:** The `update-room-state` socket event handler accepted an `elements` array without validating its type or length, allowing potential Application DoS or memory exhaustion if a client sent a massive payload or non-array data.
**Learning:** WebSocket event handlers handling lists or collections must strictly validate that the input is actually an array (`Array.isArray`) and enforce a reasonable upper bound (`length`) on size before processing it or storing it in server memory.
**Prevention:** Always use `Array.isArray()` and implement strict size constraints (e.g., `< 10000` items) for client-provided payloads intended to be parsed or stored as collections.
