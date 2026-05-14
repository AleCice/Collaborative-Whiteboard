/**
 * Custom throttle utility with leading and trailing edge support.
 * Ensures the most recent arguments are captured and executed at the end of the wait period.
 */
export function throttle(func, wait) {
  let timeout = null;
  let previous = 0;
  let lastArgs = null;
  let lastContext = null;

  const later = () => {
    previous = Date.now();
    timeout = null;
    if (lastArgs) {
      func.apply(lastContext, lastArgs);
      lastArgs = null;
      lastContext = null;
    }
  };

  return function (...args) {
    const now = Date.now();

    // Always fire on first call immediately (leading edge)
    if (!previous) {
      previous = now;
      func.apply(this, args);
      return;
    }

    const remaining = wait - (now - previous);
    lastArgs = args;
    lastContext = this;

    if (remaining <= 0 || remaining > wait) {
      if (timeout) {
        clearTimeout(timeout);
        timeout = null;
      }
      previous = now;
      func.apply(lastContext, lastArgs);
      lastArgs = null;
      lastContext = null;
    } else if (!timeout) {
      // Trailing edge
      timeout = setTimeout(later, remaining);
    }
  };
}
