## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2024-05-13 - [Socket.IO Payload Destructuring DoS]
**Vulnerability:** Node.js server crashes with a synchronous `TypeError` if a client sends `null` or a non-object payload to Socket.IO event handlers that immediately destructure the arguments (e.g., `socket.on('event', ({ prop }) => ...)`).
**Learning:** Destructuring directly in function signatures assumes the input object structure. If the input is malicious or malformed (like `null`), it circumvents downstream validation and crashes the entire application instance, leading to a Denial of Service.
**Prevention:** Accept a single `payload` parameter, explicitly check if it exists and is an object (`if (!payload || typeof payload !== 'object') return;`), and safely destructure variables only after this validation. Always validate string keys or IDs before processing them further.
