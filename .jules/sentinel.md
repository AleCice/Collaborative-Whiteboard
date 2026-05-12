## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.
## 2024-05-13 - [Socket.io Input Validation DoS]
**Vulnerability:** Socket.io endpoints accepted unvalidated arrays and strings. This allowed clients to send non-array data to endpoints expecting arrays, which the backend then relayed to other clients. The frontend map functions would crash when receiving non-array structures, creating a cross-client Denial of Service.
**Learning:** We must not assume data sent over WebSockets is valid. Malicious clients can send anything. Unbounded data inputs and missing type checks can cause backend and frontend crashes.
**Prevention:** Always validate Socket.io inputs for type and length. Specifically, use `Array.isArray()` for array inputs and enforce maximum length limits (e.g., `elements.length > 5000`) before processing or broadcasting the data.
