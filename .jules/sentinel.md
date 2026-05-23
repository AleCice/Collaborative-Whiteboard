## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2026-05-23 - [Application DoS via WebSocket Payloads]
**Vulnerability:** The `update-room-state` WebSocket event in `backend/server.js` did not validate the `elements` payload, allowing attackers to send massive or non-array payloads (e.g., massive strings or deeply nested objects).
**Learning:** Unvalidated arrays broadcasted over WebSockets can lead to memory exhaustion and Application DoS when the server attempts to process or broadcast them to other clients.
**Prevention:** Strictly validate client-provided payloads for expected types (e.g., `Array.isArray`) and enforce size/length constraints (e.g., `elements.length <= 10000`) before processing or broadcasting them.
