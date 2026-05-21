## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2024-05-21 - [Application DoS via Unbounded WebSocket Array Payloads]
**Vulnerability:** Found an Application DoS vulnerability in `backend/server.js` where the `update-room-state` event accepted an unvalidated `elements` payload, which could be an arbitrarily large object or array.
**Learning:** Client-provided payloads intended to be processed as arrays over WebSockets must be strictly validated. Without size limits and type checking, attackers can send massive payloads causing the backend to exhaust memory or CPU parsing/processing the message, and flood network bandwidth when the message is broadcasted to the room.
**Prevention:** Always use `Array.isArray()` to validate array inputs and enforce strict length constraints (e.g., `elements.length <= 10000`) before processing or broadcasting.
