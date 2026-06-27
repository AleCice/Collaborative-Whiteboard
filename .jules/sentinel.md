## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2024-05-24 - Application DoS via WebSocket Memory Exhaustion
**Vulnerability:** The `update-room-state` WebSocket event handler in the backend accepted an `elements` array without validating its type or size, allowing potential Application DoS attacks through memory exhaustion if large or invalid payloads are sent by the client.
**Learning:** Client-provided data intended to be processed as arrays over WebSockets must be strictly validated for type (e.g., `Array.isArray`) and size/length constraints.
**Prevention:** Implement input validation for all client-provided arrays to ensure they are the correct type and within acceptable length limits (e.g., `if (!Array.isArray(elements) || elements.length > 50000)`).
