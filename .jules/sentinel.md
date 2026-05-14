## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2024-05-14 - [Application DoS via Unvalidated WebSocket Payload]
**Vulnerability:** Found an Application DoS vulnerability in `backend/server.js` where the `update-room-state` event accepted the `elements` payload without checking if it was an array or enforcing a length limit. Malicious actors could send extremely large payloads causing excessive memory consumption and DoS for the server and connected clients.
**Learning:** WebSocket payloads intended to be processed as arrays or large collections must be strictly validated for type (e.g., `Array.isArray`) and size/length constraints before processing or broadcasting.
**Prevention:** Always validate payload structures and impose reasonable size/length limits on client-provided data before accepting it into server state or broadcasting to other clients.
