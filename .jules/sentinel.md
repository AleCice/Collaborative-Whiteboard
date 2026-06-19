## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.
## 2024-06-19 - [HIGH] Fix Application DoS via WebSocket Payload
**Vulnerability:** The `elements` property passed inside the `update-room-state` socket event wasn't checked for size boundaries or type in `backend/server.js`.
**Learning:** This oversight allows arbitrary lengths and types in payloads leading to memory exhaustion, parsing errors, or DoS across connected users over WebSockets.
**Prevention:** Validate array boundaries for expected maximum elements lengths (`elements.length > 10000`) and enforce strict array type boundaries using `Array.isArray(elements)`.
