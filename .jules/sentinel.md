## 2024-05-12 - [Prototype Pollution in Socket.io Room State]
**Vulnerability:** Found a prototype pollution vulnerability in `backend/server.js` where the `update-room-state` event uses client-provided `roomId` and `pageId` strings directly as keys on the in-memory `roomsData` object.
**Learning:** Even simple in-memory key-value stores in Node.js are vulnerable to prototype pollution if keys come directly from user input (like socket events) and the objects are created with `{}`, allowing `__proto__` to be used as a key.
**Prevention:** Use `Object.create(null)` for dictionaries/maps where keys are user-supplied, use ES6 `Map`, or validate keys to explicitly reject `__proto__`, `constructor`, and `prototype`.

## 2024-05-24 - [Persistent Room DoS via Unvalidated Payload]
**Vulnerability:** The backend `update-room-state` socket handler trusted the incoming `elements` payload blindly, allowing clients to send non-arrays (e.g. `null` or a massive string) which crashed the React frontend when iterating (`.some()`, `.map()`) or exhausted server memory.
**Learning:** Client-provided objects intended to be handled as arrays on the frontend must be strictly verified on the backend (`Array.isArray`) and constrained with a size limit (e.g. 10,000 items) to prevent Application DoS and memory exhaustion.
**Prevention:** Always use type and bounds checking (`Array.isArray` and `.length`) for high-throughput user state before propagating it globally.
