## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2024-05-24 - [DoS via null payload destructuring in Socket.io]
**Vulnerability:** Found a Denial of Service (DoS) vulnerability in `backend/server.js`. The socket event handlers for `update-room-state` and `clear-page` directly destructured the event payload in the function parameters (e.g., `socket.on('event', ({ prop }) => ...)`). Sending a `null` payload would trigger a synchronous `TypeError` that crashes the entire Node.js server.
**Learning:** Destructuring parameters directly in Socket.io event handlers is dangerous because malicious clients can send unexpected data types, like `null`, which cannot be destructured, causing an unhandled synchronous exception.
**Prevention:** Accept a single `payload` argument in event handlers, validate that it is an object and not null, and then safely destructure inside the handler function.
