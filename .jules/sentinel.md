## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.
## 2024-05-20 - Unvalidated WebSocket Array Payload
**Vulnerability:** The backend WebSocket event `update-room-state` accepted an `elements` array from clients without validating if it's an array or enforcing a maximum length.
**Learning:** This oversight could lead to Application Denial of Service (DoS) and memory exhaustion if a malicious client sends extremely large arrays or incorrect data types, causing the Node.js server to crash or consume all available memory.
**Prevention:** Always validate client-provided payloads intended to be processed as arrays for type (`Array.isArray`) and enforce size/length limits to prevent unbounded memory consumption.
