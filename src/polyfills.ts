// Safari 13 polyfills
if (typeof globalThis === "undefined") {
  (window as any).globalThis = window;
}

import ResizeObserverPolyfill from "resize-observer-polyfill";
if (typeof window !== "undefined" && !window.ResizeObserver) {
  window.ResizeObserver = ResizeObserverPolyfill;
}