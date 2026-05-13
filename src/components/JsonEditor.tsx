import React from "react";
import { useTranslation } from "react-i18next";
import { Wand2 } from "lucide-react";
import { toast } from "sonner";
import { formatJSON } from "@/utils/formatters";

interface JsonEditorProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  darkMode?: boolean;
  rows?: number;
  showValidation?: boolean;
  language?: "json" | "javascript";
  height?: string | number;
  showMinimap?: boolean;
}

/**
 * Simplified JsonEditor for macOS 10.15 Exclusive mode.
 * Completely removes CodeMirror to ensure zero lag and maximum stability.
 */
const JsonEditor: React.FC<JsonEditorProps> = ({
  value,
  onChange,
  placeholder: placeholderText = "",
  rows = 12,
  language = "json",
  height,
}) => {
  const { t } = useTranslation();

  const handleFormat = () => {
    if (!value.trim()) return;
    try {
      const formatted = formatJSON(value);
      onChange(formatted);
      toast.success(t("common.formatSuccess", { defaultValue: "格式化成功" }), {
        closeButton: true,
      });
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      toast.error(
        t("common.formatError", {
          defaultValue: "格式化失败：{{error}}",
          error: errorMessage,
        }),
      );
    }
  };

  return (
    <div className="flex flex-col gap-2 w-full">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholderText}
        rows={rows}
        className="w-full p-4 font-mono text-sm rounded-lg border border-border bg-background/50 focus:outline-none focus:ring-1 focus:ring-primary scroll-overlay"
        style={{ height: height || "auto", minHeight: "120px" }}
      />
      {language === "json" && (
        <button
          type="button"
          onClick={handleFormat}
          className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 transition-colors self-start"
        >
          <Wand2 className="w-3.5 h-3.5" />
          {t("common.format", { defaultValue: "格式化" })}
        </button>
      )}
    </div>
  );
};

export default JsonEditor;
