## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2024-05-13 - [Application DoS via Unvalidated WebSocket Payload]
**Vulnerability:** Found an Application DoS vulnerability in `backend/server.js` where the `update-room-state` event accepts an `elements` payload without checking its type or size, allowing potential memory exhaustion if large payloads or non-array types are sent.
**Learning:** WebSocket event handlers receiving payloads meant to be arrays must strictly validate both the type (`Array.isArray`) and enforce a maximum size limit to prevent memory exhaustion and DoS attacks.
**Prevention:** Always validate client-provided payloads for expected types and impose reasonable size limits before processing or storing them in memory.
