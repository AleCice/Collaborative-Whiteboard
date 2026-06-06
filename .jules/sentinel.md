## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2024-06-06 - [Application DoS via Unvalidated WebSocket Payload Size]
**Vulnerability:** The `update-room-state` event in `backend/server.js` previously lacked type and size validation for the incoming `elements` array, allowing potential memory exhaustion and Application Denial of Service (DoS) attacks if a large payload is sent.
**Learning:** WebSocket payloads, especially those processed as arrays or objects by the backend and broadcast to others, must be strictly validated. Unbounded payloads can lead to severe memory consumption and performance degradation.
**Prevention:** Implement strict length/size and type constraints on client-supplied data structures (e.g., ensuring `Array.isArray(elements)` and limiting the array length).
