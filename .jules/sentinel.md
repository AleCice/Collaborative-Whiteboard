## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.
## 2025-05-16 - [Fix Application DoS via unvalidated WebSocket payloads]
**Vulnerability:** The `update-room-state` WebSocket event listener accepted an `elements` payload without checking if it was an array or restricting its size.
**Learning:** Malicious or buggy clients could send massive arrays or incorrect data types, leading to Memory Exhaustion (Application DoS) on the backend server, as it attempts to parse and broadcast these giant payloads. This pattern is particularly dangerous for collaborative apps receiving high-frequency updates.
**Prevention:** Always validate client-provided payloads intended to be processed as arrays by strictly checking type (e.g., `Array.isArray`) and enforcing sane size/length constraints before updating server state or broadcasting.
