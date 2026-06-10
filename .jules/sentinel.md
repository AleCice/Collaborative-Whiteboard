## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2024-06-10 - [Application DoS via Unvalidated Array Payloads]
**Vulnerability:** Found a vulnerability in `backend/server.js` where the `update-room-state` event accepted an unvalidated `elements` payload and stored it directly in memory.
**Learning:** Client-provided payloads intended to be processed or stored as arrays must be strictly validated for type (`Array.isArray`) and size/length constraints. Without validation, attackers can send massive arrays or non-array objects, leading to Application Denial of Service (DoS) through memory exhaustion.
**Prevention:** Always validate the type and enforce maximum length limits on array payloads before processing or storing them in memory or the database.
