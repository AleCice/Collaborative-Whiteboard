## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2024-05-13 - [Application DoS via Oversized WebSocket Payloads]
**Vulnerability:** The `update-room-state` WebSocket event in `backend/server.js` was blindly accepting the `elements` payload from clients and assigning it to server memory without validating its type or size.
**Learning:** WebSocket payloads, specifically those dealing with large arrays of state elements like canvas drawing data, can be exploited for Application DoS and memory exhaustion if a malicious client sends extremely large or maliciously constructed payloads.
**Prevention:** Always validate client-provided payloads intended to be processed as arrays. Use `Array.isArray` for type checking and enforce size/length constraints (e.g., `elements.length > 50000`) before storing the payload in memory or broadcasting it.
