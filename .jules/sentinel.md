## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2024-06-17 - [Application DoS via Unbounded Payload]
**Vulnerability:** Found a vulnerability in `backend/server.js` where the `update-room-state` event allowed clients to send arbitrarily large `elements` arrays without any validation or limits.
**Learning:** WebSocket and Socket.io event handlers must strictly validate the type and size of all client-provided payloads (especially arrays and objects) before processing them or storing them in memory, to prevent Application Denial of Service (DoS) and memory exhaustion attacks.
**Prevention:** Always validate client inputs in socket event handlers. Check types (e.g., `Array.isArray()`) and enforce reasonable size/length limits on arrays and strings.
