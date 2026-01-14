import { EditorContent } from "@tiptap/react";
import { useTheme } from "@components/core/theme";
import "./editor.css";

export default function TiptapEditor({ editor }) {
  const { theme } = useTheme();

  if (!editor) return null;

  return (
    <div
      className={
        theme === "dark"
          ? "editor-dark h-full"
          : "editor-light h-full"
      }
    >
      <EditorContent editor={editor} className="h-full" />
    </div>
  );
}
