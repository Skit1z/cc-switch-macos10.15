import React from "react";

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

/**
 * Simplified MarkdownEditor for macOS 10.15 Exclusive mode.
 * Uses a native textarea to eliminate all parsing lag and external dependencies.
 */
const MarkdownEditor: React.FC<MarkdownEditorProps> = ({
  value,
  onChange,
  placeholder = "",
}) => {
  return (
    <div className="w-full h-full min-h-[400px]">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full h-full min-h-[400px] p-6 font-mono text-sm leading-relaxed rounded-xl border border-border bg-background/50 focus:outline-none focus:ring-1 focus:ring-primary scroll-overlay resize-none"
      />
    </div>
  );
};

export default MarkdownEditor;
