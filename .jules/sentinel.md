## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.
## 2024-05-24 - [Application DoS via Unvalidated Array Payload]
**Vulnerability:** Found an Application DoS vulnerability in `backend/server.js` where the `update-room-state` event assumed the `elements` payload was an array and had no bounds checking. A malicious client could send extremely large objects or arrays, consuming server memory and CPU, or causing a crash if `Array.isArray` properties are expected later.
**Learning:** Any client-provided payload intended to be processed as an array must be strictly validated for type (e.g., `Array.isArray`) and size/length constraints to prevent Application DoS and memory exhaustion.
**Prevention:** Always validate both the type (using `Array.isArray`) and the maximum allowed length of arrays received from client input over WebSockets before storing or processing them.
