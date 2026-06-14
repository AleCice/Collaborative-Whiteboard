## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2024-06-14 - [Application DoS via Unvalidated WebSocket Arrays]
**Vulnerability:** The `update-room-state` event allowed clients to send arbitrarily large payloads (or non-array payloads) for the `elements` property, which were stored directly in memory without validation.
**Learning:** WebSocket messages that update in-memory state can easily cause memory exhaustion and Denial of Service (DoS) if the size and type of complex objects (like arrays) are not strictly validated before being processed and stored.
**Prevention:** Always validate client-provided payloads intended to be processed as arrays by strictly checking type (`Array.isArray`) and size/length constraints before allocation or processing.
