## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2024-06-05 - Application DoS via WebSocket payload
**Vulnerability:** Unbounded array payload in WebSocket event `update-room-state` allowed arbitrary large array lengths, enabling Application DoS and potential memory exhaustion.
**Learning:** Client-provided payloads intended to be processed as arrays were not strictly validated for type (`Array.isArray`) or size constraints before being stored in the server's state map or broadcast to other clients.
**Prevention:** Always validate that incoming payloads expected to be arrays are actually arrays (`Array.isArray()`) and impose a strict maximum length limit before processing them.
