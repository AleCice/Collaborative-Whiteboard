## 2024-05-24 - Throttling WebSocket emissions in React 19
**Learning:** When building collaborative drawing apps in React 19, assigning a throttled function to a local variable inside the state updater callback and calling it immediately outside fails because state updaters are asynchronous.
**Action:** Use a custom throttle utility wrapped in `useMemo` with an empty dependency array (and `useRef` for persistent state) outside the update callback, and apply the throttled emit directly on state change instead of trying to persist variables from within `setPagesData`.
