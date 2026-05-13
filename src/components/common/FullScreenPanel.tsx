import React from "react";
import { createPortal } from "react-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DRAG_REGION_ATTR, DRAG_REGION_STYLE } from "@/lib/platform";
import { isTextEditableTarget } from "@/utils/domUtils";

interface FullScreenPanelProps {
  isOpen: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

const DRAG_BAR_HEIGHT = 28; // Fixed for macOS
const HEADER_HEIGHT = 64; // px - match App.tsx

/**
 * Reusable full-screen panel component - Optimized for macOS 10.15
 * No animations, solid backgrounds, maximum stability.
 */
export const FullScreenPanel: React.FC<FullScreenPanelProps> = ({
  isOpen,
  title,
  onClose,
  children,
  footer,
}) => {
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // ESC 键关闭面板
  const onCloseRef = React.useRef(onClose);

  React.useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  React.useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (event.defaultPrevented) return;
        if (isTextEditableTarget(event.target)) return;
        event.stopPropagation();
        onCloseRef.current();
      }
    };

    window.addEventListener("keydown", handleKeyDown, false);
    return () => {
      window.removeEventListener("keydown", handleKeyDown, false);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const panelContent = (
    <div
      className="fixed flex flex-col"
      style={{
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 500,
        backgroundColor: "white",
        visibility: "visible",
        opacity: 1,
        display: "flex",
      }}
    >
      {/* Drag region */}
      <div
        data-tauri-drag-region
        style={
          {
            WebkitAppRegion: "drag",
            height: DRAG_BAR_HEIGHT,
            width: "100%",
            flexShrink: 0,
          } as React.CSSProperties
        }
      />

      {/* Header */}
      <div
        className="flex-shrink-0 flex items-center"
        {...DRAG_REGION_ATTR}
        style={
          {
            ...DRAG_REGION_STYLE,
            backgroundColor: "white",
            height: HEADER_HEIGHT,
            borderBottom: "1px solid #e5e7eb",
            display: "flex",
            alignItems: "center",
          } as React.CSSProperties
        }
      >
        <div
          className="px-6 w-full flex items-center gap-4"
          {...DRAG_REGION_ATTR}
          style={
            {
              ...DRAG_REGION_STYLE,
              display: "flex",
              alignItems: "center",
            } as React.CSSProperties
          }
        >
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={onClose}
            className="rounded-lg select-none"
            style={{ WebkitAppRegion: "no-drag" } as React.CSSProperties}
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h2
            className="text-lg font-semibold text-foreground select-none"
            style={{ color: "#333" }}
          >
            {title}
          </h2>
        </div>
      </div>

      {/* Content */}
      <div
        className="flex-1 overflow-y-auto bg-white"
        style={{ backgroundColor: "white", display: "block" }}
      >
        <div className="px-6 py-6 space-y-6 w-full">{children}</div>
      </div>

      {/* Footer */}
      {footer && (
        <div
          className="flex-shrink-0 py-4 border-t border-border-default bg-white"
          style={{ borderTop: "1px solid #e5e7eb" }}
        >
          <div
            className="px-6 flex items-center justify-end gap-3"
            style={{ display: "flex", justifyContent: "flex-end" }}
          >
            {footer}
          </div>
        </div>
      )}
    </div>
  );

  // We use createPortal to ensure the fixed element isn't clipped by any overflow:hidden or transform parents
  return createPortal(panelContent, document.body);
};
