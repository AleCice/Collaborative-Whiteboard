## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2024-06-17 - [Application DoS via Unbounded WebSocket Payload Arrays]
**Vulnerability:** The `update-room-state` event allowed clients to send arbitrarily large arrays as the `elements` payload, leading to potential memory exhaustion and Application DoS when the server attempts to process and broadcast these payloads.
**Learning:** WebSocket payloads intended to be arrays must be strictly validated for type (`Array.isArray`) and length constraints. Without such checks, a malicious client could crash the Node process by sending massive arrays.
**Prevention:** Always enforce strict validation and upper bounds (e.g., `elements.length > 50000`) for arrays and objects received over WebSockets before storing or broadcasting them.
