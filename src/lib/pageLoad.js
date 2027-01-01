// Runs callback once the window "load" event has fired. Unlike a bare
// addEventListener("load"), this also handles the case where the event fired
// before the caller subscribed. Returns an unsubscribe function.
export const onWindowLoad = (callback) => {
  if (document.readyState === "complete") {
    callback();
    return () => {};
  }
  window.addEventListener("load", callback, { once: true });
  return () => window.removeEventListener("load", callback);
};

// Resolves when the image has loaded or failed. A failed image must not
// block the page, so this never rejects.
export const preloadImage = (src) =>
  new Promise((resolve) => {
    const img = new Image();
    img.onload = resolve;
    img.onerror = resolve;
    img.src = src;
  });

// Resolves when the font has loaded or failed. Never rejects.
export const preloadFont = (font) =>
  document.fonts && document.fonts.load
    ? document.fonts.load(font).catch(() => {})
    : Promise.resolve();
