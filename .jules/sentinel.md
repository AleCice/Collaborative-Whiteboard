## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2024-05-24 - [Application DoS via Unbounded Array Allocation]
**Vulnerability:** Found an Application DoS vulnerability in `backend/server.js` where the `update-room-state` event accepted an `elements` property without validating its type (whether it's an array) or size, allowing potential memory exhaustion by storing large arrays in the server's memory.
**Learning:** Client-provided payloads intended to be processed as arrays must be strictly validated for type (e.g., `Array.isArray`) and size/length constraints before storing them on the backend.
**Prevention:** Implement explicit type checks (like `Array.isArray`) and size/length bounds checks (e.g., `elements.length > 10000`) on arrays received via WebSockets to prevent memory exhaustion and DoS attacks.
