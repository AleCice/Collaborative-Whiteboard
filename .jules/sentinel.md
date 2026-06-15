## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2024-06-16 - [WebSocket Payload Array Validation]
**Vulnerability:** Found missing validation on the `elements` array payload for the `update-room-state` event in `backend/server.js`. The server was blindly accepting the payload without verifying it was an array or checking its size.
**Learning:** WebSocket event payloads must be treated as untrusted input. Failing to enforce type and size limits on array structures can allow an attacker to send massive payloads, leading to Application Denial of Service (DoS) through memory exhaustion and CPU spikes during broadcasting.
**Prevention:** Always validate client-provided payloads intended to be processed as arrays using strict type checks (e.g., `Array.isArray`) and enforce reasonable length/size constraints before processing or storing them in memory.
