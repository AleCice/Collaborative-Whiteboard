## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.
## 2025-06-02 - [Payload Validation for WebSocket Events]
**Vulnerability:** Client-provided arrays in WebSocket events (`update-room-state`) lacked strict type and length validation, leading to potential Application DoS or memory exhaustion.
**Learning:** For high-frequency collaboration events like drawing, large malicious payloads can crash the Node.js server.
**Prevention:** Strictly validate `Array.isArray()` and implement maximum length constraints (e.g., `elements.length > 10000`) before processing array payloads in WebSockets.
