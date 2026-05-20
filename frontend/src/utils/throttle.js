export function throttle(func, wait) {
  let timeout = null, previous = 0, lastArgs = null;
  const throttled = (...args) => {
    const now = Date.now();
    if (!previous) previous = now;
    const remaining = wait - (now - previous);
    lastArgs = args;
    if (remaining <= 0 || remaining > wait) {
      if (timeout) { clearTimeout(timeout); timeout = null; }
      previous = now;
      func(...lastArgs);
      lastArgs = null;
    } else if (!timeout) {
      timeout = setTimeout(() => {
        previous = Date.now();
        timeout = null;
        if (lastArgs) { func(...lastArgs); lastArgs = null; }
      }, remaining);
    }
  };
  throttled.cancel = () => {
    if (timeout) clearTimeout(timeout);
    timeout = null; previous = 0; lastArgs = null;
  };
  return throttled;
}
