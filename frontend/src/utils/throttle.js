export function throttle(func, wait) {
  let timeout = null;
  let previous = 0;
  let lastArgs = null;
  let lastContext = null;

  const later = function () {
    previous = Date.now();
    timeout = null;
    const args = lastArgs;
    const context = lastContext;
    lastArgs = null;
    lastContext = null;
    if (args) {
      func.apply(context, args);
    }
  };

  const throttled = function (...args) {
    const now = Date.now();
    if (!previous) previous = now;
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
      lastArgs = null;
      lastContext = null;
    } else if (!timeout) {
      timeout = setTimeout(later, remaining);
    }
  };

  throttled.cancel = function () {
    if (timeout) {
      clearTimeout(timeout);
    }
    previous = 0;
    timeout = null;
    lastArgs = null;
    lastContext = null;
  };

  return throttled;
}
