// macOS 10.15 Exclusive Platform Logic
// Simplified to eliminate all non-macOS code paths and achieve maximum performance.

export const isMac = (): boolean => true;
export const isWindows = (): boolean => false;
export const isLinux = (): boolean => false;

// macOS always enables drag regions.
export const DRAG_REGION_ENABLED = true;

export const DRAG_REGION_ATTR: Record<string, unknown> = {
  "data-tauri-drag-region": true,
};

export const DRAG_REGION_STYLE: Record<string, unknown> = {
  WebkitAppRegion: "drag",
};
