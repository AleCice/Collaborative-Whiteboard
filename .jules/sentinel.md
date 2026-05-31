## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2024-05-12 - [Application DoS via unvalidated WebSocket Arrays]
**Vulnerability:** Found an Application DoS vulnerability in `backend/server.js` where the `update-room-state` event does not validate the size or type of the `elements` parameter, allowing a malicious client to send extremely large arrays or non-array types causing memory exhaustion or errors.
**Learning:** When accepting arrays from clients over WebSockets, the length and type of the array must be strictly validated to prevent Application DoS and memory exhaustion.
**Prevention:** Always use `Array.isArray` and enforce size/length constraints on client-provided payloads intended to be processed as arrays.
