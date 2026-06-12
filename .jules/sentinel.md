## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2024-06-12 - [Application DoS via Unbounded WebSocket Payloads]
**Vulnerability:** The `update-room-state` socket event handler allowed clients to send unbounded `elements` arrays. This could lead to Application Denial of Service (DoS) and memory exhaustion if a malicious actor sent massive payloads.
**Learning:** Client-provided inputs intended to be stored in-memory, particularly arrays or large strings over WebSockets, must have strict length and size constraints. Assuming client-side validation is insufficient.
**Prevention:** Always validate that incoming payloads strictly conform to expected types (e.g., `Array.isArray`) and enforce reasonable limits on array lengths or payload sizes at the boundary before processing or storing the data.
