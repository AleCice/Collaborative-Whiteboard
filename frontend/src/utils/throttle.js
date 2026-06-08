export const throttle = (func, limit) => {
  let inThrottle = false;
  let lastArgs = null;
  let timeoutId = null;

  const throttled = (...args) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      timeoutId = setTimeout(function checkLastArgs() {
        if (lastArgs) {
          func(...lastArgs);
          lastArgs = null;
          timeoutId = setTimeout(checkLastArgs, limit);
        } else {
          inThrottle = false;
        }
      }, limit);
    } else {
      lastArgs = args;
    }
  };

  throttled.cancel = () => {
    clearTimeout(timeoutId);
    inThrottle = false;
    lastArgs = null;
  };

  return throttled;
};
