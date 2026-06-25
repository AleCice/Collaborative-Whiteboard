## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2025-06-25 - [Application DoS via Unbounded WebSocket Array Payloads]
**Vulnerability:** Found a vulnerability in `backend/server.js` where the `update-room-state` event accepted an `elements` array directly from the client without validating that it is an array or checking its size/length.
**Learning:** Client-provided arrays sent over WebSockets must be strictly validated. Allowing unbounded arrays can lead to memory exhaustion and Application DoS when the server attempts to process or store the oversized payload.
**Prevention:** Always validate client payloads intended to be arrays using `Array.isArray()` and enforce strict length constraints (e.g., `< 5000`) before processing or storing them in memory.
