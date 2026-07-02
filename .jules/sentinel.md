## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.
## 2024-05-24 - [CRITICAL] Fix DoS vulnerability via unhandled null payload
**Vulnerability:** Socket.io event handlers in the backend were blindly destructuring the event payload parameter (e.g., `({ roomId, pageId }) => {}`). A malicious client sending a `null` payload would trigger a synchronous `TypeError: Cannot destructure property...` and immediately crash the Node.js process, leading to a Denial of Service (DoS).
**Learning:** Destructuring directly in function parameters assumes the argument will always be an object. In Socket.io, clients can send any data type, including `null` or primitives, bypassing type expectations.
**Prevention:** Always accept a single `payload` argument in event handlers, validate it is a non-null object (`if (!payload || typeof payload !== 'object') return;`), and perform destructuring securely inside the function body.
