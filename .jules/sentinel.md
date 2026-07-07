## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2024-07-07 - [Denial of Service via Socket.io Null Payload Destructuring]
**Vulnerability:** Found a DoS vulnerability in `backend/server.js` where socket event handlers for `update-room-state` and `clear-page` directly destructured parameters, crashing the server when a `null` payload was received.
**Learning:** In Socket.io, sending a `null` payload triggers a synchronous `TypeError` if the handler directly destructures the payload, crashing the entire Node.js server.
**Prevention:** Avoid direct destructuring in Socket.io event handlers. Accept a single payload object, validate it using `if (!payload || typeof payload !== 'object') return;`, and then destructure safely inside the handler.
