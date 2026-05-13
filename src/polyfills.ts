// Safari 13 (macOS 10.15) "Best Compatibility" Hardening Polyfills

if (typeof globalThis === "undefined") {
  (window as any).globalThis = window;
}

// Dummy BigInt polyfill for libraries like zod that reference BigInt at startup
if (typeof (globalThis as any).BigInt === "undefined") {
  (globalThis as any).BigInt = function (value: any) {
    const n = Number(value);
    if (isNaN(n)) return 0;
    return n;
  };
}

// String.prototype.replaceAll polyfill
if (!String.prototype.replaceAll) {
  String.prototype.replaceAll = function (this: string, str: any, newStr: any) {
    if (
      Object.prototype.toString.call(str).toLowerCase() === "[object regexp]"
    ) {
      return this.replace(str, newStr);
    }
    return this.replace(
      new RegExp(str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g"),
      newStr,
    );
  };
}

// Object.fromEntries polyfill
if (!Object.fromEntries) {
  Object.fromEntries = function (entries: any) {
    if (!entries || !entries[Symbol.iterator]) {
      throw new Error(
        "Object.fromEntries() requires a single iterable argument",
      );
    }
    const o = {};
    for (const [key, value] of entries) {
      (o as any)[key] = value;
    }
    return o;
  } as any;
}

// Promise.allSettled polyfill
if (!Promise.allSettled) {
  (Promise as any).allSettled = function (promises: any[]) {
    return Promise.all(
      promises.map((p) =>
        Promise.resolve(p).then(
          (value) => ({ status: "fulfilled", value }),
          (reason) => ({ status: "rejected", reason }),
        ),
      ),
    );
  } as any;
}

// Array.prototype.at polyfill (Safari < 15.4)
if (!Array.prototype.at) {
  Array.prototype.at = function (this: any[], index: number) {
    const len = this.length;
    const k = index >= 0 ? index : len + index;
    if (k < 0 || k >= len) return undefined;
    return this[k];
  } as any;
}

// Array.prototype.flatMap polyfill (Safari < 13.1)
if (!Array.prototype.flatMap) {
  Array.prototype.flatMap = function (
    this: any[],
    callback: any,
    thisArg: any,
  ) {
    return Array.prototype.map
      .call(this, callback, thisArg)
      .reduce((acc: any[], val: any) => acc.concat(val), []);
  } as any;
}

// Polyfill for crypto.randomUUID
if (typeof crypto !== "undefined" && !crypto.randomUUID) {
  (crypto as any).randomUUID = function () {
    return (([1e7] as any) + -1e3 + -4e3 + -8e3 + -1e11).replace(
      /[018]/g,
      (c: any) =>
        (
          c ^
          (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))
        ).toString(16),
    );
  };
}

// Polyfill for requestIdleCallback
if (typeof window !== "undefined" && !window.requestIdleCallback) {
  (window as any).requestIdleCallback = function (cb: any) {
    const start = Date.now();
    return setTimeout(function () {
      cb({
        didTimeout: false,
        timeRemaining: function () {
          return Math.max(0, 50 - (Date.now() - start));
        },
      });
    }, 1);
  };
  (window as any).cancelIdleCallback = function (id: any) {
    clearTimeout(id);
  };
}

// Polyfill for queueMicrotask
if (typeof window !== "undefined" && !window.queueMicrotask) {
  (window as any).queueMicrotask = function (callback: any) {
    Promise.resolve()
      .then(callback)
      .catch((e) =>
        setTimeout(() => {
          throw e;
        }),
      );
  };
}

// Polyfill for MediaQueryList.addEventListener
if (typeof window !== "undefined" && window.matchMedia) {
  const mql = window.matchMedia("(min-width: 1px)");
  if (!mql.addEventListener) {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = function (query: string) {
      const result = originalMatchMedia(query);
      if (!result.addEventListener) {
        result.addEventListener = function (
          type: string,
          listener: EventListener,
        ) {
          if (type === "change") {
            (result as any).addListener(listener);
          }
        };
        result.removeEventListener = function (
          type: string,
          listener: EventListener,
        ) {
          if (type === "change") {
            (result as any).removeListener(listener);
          }
        };
      }
      return result;
    } as any;
  }
}

import ResizeObserverPolyfill from "resize-observer-polyfill";
if (typeof window !== "undefined") {
  if (!(window as any).ResizeObserver) {
    (window as any).ResizeObserver = ResizeObserverPolyfill;
  }

  // Force Safari 13 detection for CSS fixes (Tauri WKWebView on macOS 10.15 might not have 'Safari' in UA)
  const ua = navigator.userAgent;
  const isSafari13 =
    /Mac OS X 10_15/.test(ua) && /AppleWebKit/.test(ua) && !/Chrome/.test(ua);
  if (isSafari13) {
    document.documentElement.classList.add("is-safari-13");
  }
}
