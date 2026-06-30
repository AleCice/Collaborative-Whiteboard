## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2024-05-28 - [Unhandled Exception DoS in Socket.io Handlers]
**Vulnerability:** Socket.io event handlers destructured their object parameters directly (e.g. `socket.on('event', ({ prop }) => ...)`). Sending a `null` payload over WebSocket causes an Uncaught Exception (`TypeError: Cannot destructure property...`) which crashes the entire Node.js server.
**Learning:** Socket.io's unhandled exception mechanism does not automatically catch and ignore exceptions originating from synchronous destructuring at the function parameter level, leading to Denial of Service for all users.
**Prevention:** Always accept a single `payload` argument, validate its type (e.g. `if (!payload || typeof payload !== 'object') return;`), and perform destructuring inside the function body safely. Ensure to also validate types of non-object payloads (e.g. primitive `string` IDs).
