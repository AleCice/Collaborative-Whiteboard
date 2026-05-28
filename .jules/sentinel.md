## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2024-05-28 - [Application DoS via WebSocket Array Payload]
**Vulnerability:** The `update-room-state` WebSocket event in `backend/server.js` was missing validation on the `elements` payload, allowing a client to send an extremely large array or a non-array object, leading to potential Application DoS and memory exhaustion on the server.
**Learning:** WebSocket handlers that process arrays of data must strictly validate both the type (`Array.isArray`) and the maximum size/length of the array to prevent malicious clients from overwhelming server memory.
**Prevention:** Always implement strong type and bounds checking on client-provided payloads, especially for arrays or complex objects, before processing or storing them in memory.
