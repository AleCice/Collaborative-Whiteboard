## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.
## 2025-02-27 - [Application DoS via Unvalidated Array Payload]
**Vulnerability:** The `update-room-state` socket event handler accepted an `elements` array payload without validating its type or length, which could allow malicious clients to exhaust server memory and cause a DoS condition.
**Learning:** WebSocket handlers that receive arrays from clients are highly susceptible to Application DoS. When the length is unchecked, Node's memory can easily be overloaded. When the type is unchecked, an attacker could send a massive object string instead of an array.
**Prevention:** Always enforce strong typing (`Array.isArray()`) and establish a strict maximum limit (`length <= 10000`) for all array-like inputs received from untrusted clients, taking care to use defensive programming (`!== undefined`) to prevent crashing valid but optional events.
