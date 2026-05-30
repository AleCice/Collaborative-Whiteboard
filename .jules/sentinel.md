## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2024-05-30 - [Application DoS via Unvalidated WebSocket Payload]
**Vulnerability:** Found an Application DoS (Denial of Service) and memory exhaustion vulnerability in `backend/server.js` where the `update-room-state` event processes client-provided `elements` payload without validating its type (whether it's an array) or its size/length.
**Learning:** WebSocket payloads stored in memory must be strictly validated. Trusting client-provided payloads blindly can lead to memory exhaustion and Application DoS if malicious actors send extremely large payloads or non-array payloads that get persisted in memory and broadcast to other clients.
**Prevention:** Always validate the type (e.g., `Array.isArray(payload)`) and enforce size constraints (e.g., `payload.length <= 10000`) for data received via WebSockets before storing it in memory or broadcasting it.
