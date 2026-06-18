## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.
## 2025-02-23 - Application DoS via Oversized WebSocket Payloads
**Vulnerability:** The backend `update-room-state` socket event lacked payload validation for the `elements` array, allowing attackers to submit gigabyte-sized arrays, causing memory exhaustion and Application Denial of Service (DoS).
**Learning:** WebSocket messages that are subsequently held in memory or broadcasted create vectors for volumetric attacks. Even small clients can produce massive arrays in JS without limits, crashing the server.
**Prevention:** Always validate both the type (e.g. `Array.isArray`) and the size/length of any client-provided array payloads in WebSocket event handlers before storing them in state or broadcasting them.
