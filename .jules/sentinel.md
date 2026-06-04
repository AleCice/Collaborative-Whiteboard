## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2024-06-05 - Fix Application DoS via unvalidated WebSocket array payloads
**Vulnerability:** Unvalidated `elements` array payload in `update-room-state` event allowed arbitrary data and unbound sizes, leading to Application DoS and memory exhaustion.
**Learning:** Client-provided payloads intended to be arrays must be strictly validated for type and length constraints on the server before storing in memory.
**Prevention:** Always validate `Array.isArray()` and check length/size limits for array payloads over WebSockets.
