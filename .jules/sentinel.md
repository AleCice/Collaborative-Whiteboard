## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2024-05-13 - [Application DoS via Unbounded Array Payloads in WebSockets]
**Vulnerability:** Found a vulnerability in `backend/server.js` where the `update-room-state` event accepted the `elements` payload from the client without checking if it was an array or enforcing a maximum length constraint. An attacker could send massive payloads or non-array data types, leading to memory exhaustion (Application DoS) and potential backend crashes.
**Learning:** WebSocket payloads must be strictly validated on the server side just like HTTP requests. Even if the frontend correctly sends arrays, malicious clients can bypass the UI and emit arbitrary events with large payloads to overwhelm the server's memory and CPU.
**Prevention:** Always validate client-provided payloads intended to be processed as arrays using strict type checks (`Array.isArray`) and enforce size/length limits (`elements.length < MAX_LIMIT`) before processing or broadcasting them.
