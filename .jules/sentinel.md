## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2024-07-06 - [DoS via direct parameter destructuring in Socket.io]
**Vulnerability:** Found a Denial of Service (DoS) vulnerability in `backend/server.js` where socket event handlers directly destructured payload arguments in their parameter list (e.g., `socket.on('event', ({ prop }) => ...)`). Sending a `null` payload triggers a synchronous `TypeError` that crashes the entire Node.js server.
**Learning:** Node.js server can be crashed easily with malicious payloads if event handler arguments are directly destructured without validation, because destructuring `null` or `undefined` throws an error synchronously before the body of the function executes.
**Prevention:** Always accept a single `payload` argument, validate it is a non-null object inside the handler function, and destructure safely inside the handler block rather than in the parameter list.
