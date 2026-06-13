## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2024-06-13 - [Application DoS via Malformed WebSocket Payloads]
**Vulnerability:** The `update-room-state` WebSocket event handler in `backend/server.js` previously accepted the `elements` payload without explicitly checking if it was an array or enforcing length bounds. This allowed a malicious client to send arbitrarily large objects or non-arrays.
**Learning:** In collaborative applications where client payloads are directly mirrored or kept in server memory to manage room state, all dynamically sized structures (like collections of canvas objects) must be strictly validated. Assuming well-behaved clients opens the server up to OOM (Out Of Memory) crashes or bandwidth exhaustion.
**Prevention:** Always implement strong typing and size limits on input variables for real-time channels. Enforce validation (e.g., `Array.isArray(elements)` and `.length > LIMIT`) at the point of ingestion before updating backend state representations.
