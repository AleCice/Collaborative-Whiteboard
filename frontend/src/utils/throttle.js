export function throttle(func, wait) {
  let timeout = null;
  let previous = 0;
  let lastArgs = null;
  let lastContext = null;

  const later = function () {
    previous = Date.now();
    timeout = null;
    if (lastArgs) {
      func.apply(lastContext, lastArgs);
      lastContext = lastArgs = null;
    }
  };

  const throttled = function (...args) {
    const now = Date.now();
    const remaining = wait - (now - previous);
    lastContext = this;
    lastArgs = args;

    if (remaining <= 0 || remaining > wait) {
      if (timeout) {
        clearTimeout(timeout);
        timeout = null;
      }
      previous = now;
      func.apply(lastContext, lastArgs);
      lastContext = lastArgs = null;
    } else if (!timeout) {
      timeout = setTimeout(later, remaining);
    }
  };

  throttled.cancel = function () {
    if (timeout) {
      clearTimeout(timeout);
      timeout = null;
    }
    previous = 0;
    lastArgs = null;
    lastContext = null;
  };

  return throttled;
}
