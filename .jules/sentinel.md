## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2024-05-13 - [Application DoS via Unvalidated Array Payload]
**Vulnerability:** Found an Application DoS vulnerability in `backend/server.js` where the `update-room-state` WebSocket event accepted an `elements` payload without validating its type (array) or size, allowing potential memory exhaustion.
**Learning:** Client-provided payloads intended to be processed as arrays over WebSockets must be strictly validated for type and size constraints to prevent attackers from sending massive payloads that crash the server.
**Prevention:** Always use `Array.isArray()` to validate array inputs and enforce strict length limits (e.g., `< 50000`) before processing or storing the data.
