## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.
## 2024-05-31 - [DoS via null Socket.IO Payload Destructuring]
**Vulnerability:** Node.js server crashed synchronously with `TypeError: Cannot destructure property...` when a malicious client emitted a Socket.IO event with a `null` payload instead of the expected object.
**Learning:** Direct object destructuring in Socket.IO event handler signatures (e.g., `socket.on('event', ({ prop }) => ...`) blindly assumes the payload is an object. If a remote client sends `null`, the destructuring assignment evaluates `null`, triggering an immediate, uncatchable Node.js fatal error that crashes the entire backend.
**Prevention:** Never destructure event payloads directly in the handler signature. Instead, accept a single `payload` argument, validate that it is truthy and `typeof payload === 'object'`, and then perform destructuring safely inside the handler function body.
