import { useEffect, useState, useRef } from "react";
import { Menu } from "lucide-react";
import { Button } from "@ui/button";
import { cn } from "@lib/utils";
import useMediaQuery from "@ui-hooks/useMediaQuery";
import { useAutoSave } from "../hooks/useAutoSave";

import { useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import Underline from "@tiptap/extension-underline";
import Superscript from "@tiptap/extension-superscript";
import Subscript from "@tiptap/extension-subscript";
import Highlight from "@tiptap/extension-highlight";
import Link from "@tiptap/extension-link";
import TaskList from "@tiptap/extension-task-list";
import TaskItem from "@tiptap/extension-task-item";

import ListBackspaceExit from "../editor/extensions/listBackspaceExit";
import EditorToolbar from "../editor/EditorToolbar";
import TiptapEditor from "../editor/TiptapEditor";
import Sidebar from "@components/core/navigation/Sidebar";
import { useNotes } from "../hooks/useNotes";

/* -------- helpers -------- */
function NoNotesState({ onCreate }) {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center gap-4 px-6">
      <h2 className="text-2xl font-semibold">No notes yet</h2>
      <p className="text-muted-foreground max-w-sm">
        Create your first note to start writing.
      </p>
      <Button onClick={onCreate}>Create your first note</Button>
    </div>
  );
}

function NoActiveNoteState() {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center gap-2 px-6">
      <h2 className="text-xl font-semibold">No note selected</h2>
      <p className="text-muted-foreground">
        Select a note from the sidebar to begin editing.
      </p>
    </div>
  );
}

function deriveTitleFromContent(html) {
  const div = document.createElement("div");
  div.innerHTML = html || "";
  const text = div.textContent?.trim();
  if (!text) return null;
  return text.split(/\s+/).slice(0, 2).join(" ");
}

/* -------- component -------- */

export default function NotesPage() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const [sidebarOpen, setSidebarOpen] = useState(!isMobile);
  const SIDEBAR_WIDTH = 280;

  const {
    notes,
    activeNote,
    setActiveNoteId,
    createNote,
    updateNote,
    deleteNote,
    loading,
  } = useNotes();

  /* handle note deletion */
  function handleDeleteNote(noteId) {
    const index = notes.findIndex((n) => n.id === noteId);
    const isDeletingActive = activeNote?.id === noteId;

    deleteNote(noteId);

    if (!isDeletingActive) return;

    const next = notes[index + 1] || notes[index - 1] || null;
    setActiveNoteId(next ? next.id : null);
  }

  /* local editor state (NOT Firestore) */
  const [localContent, setLocalContent] = useState("");

  /* save indicator animation state */
  const [showIndicator, setShowIndicator] = useState(false);
  const [isEntering, setIsEntering] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  /* autosave */
  const { status: saveStatus } = useAutoSave({
    value: localContent,
    enabled: !!activeNote && localContent !== (activeNote?.content || ""),
    delay: 1500,
    onSave: (content) => {
      const updates = { content };

      // 🔑 auto-title ONLY if untouched
      if (activeNote.title === "Untitled") {
        const derived = deriveTitleFromContent(content);
        if (derived) {
          updates.title = derived;
        }
      }

      return updateNote(activeNote.id, updates);
    },
  });

  /* save indicator transitions */
  useEffect(() => {
    if (saveStatus !== "idle") {
      setShowIndicator(true);
      setIsEntering(true);
      setIsExiting(false);

      const t = setTimeout(() => setIsEntering(false), 10);
      return () => clearTimeout(t);
    }

    if (showIndicator) {
      setIsExiting(true);
      const t = setTimeout(() => {
        setShowIndicator(false);
        setIsExiting(false);
      }, 300);
      return () => clearTimeout(t);
    }
  }, [saveStatus, showIndicator]);

  /* editor */
  const editor = useEditor({
    extensions: [
      ListBackspaceExit,
      StarterKit.configure({ heading: { levels: [1, 2, 3] } }),
      Placeholder.configure({ placeholder: "Start writing…" }),
      Underline,
      Highlight.configure({ multicolor: false }),
      Superscript.configure({ excludes: "subscript" }),
      Subscript.configure({ excludes: "superscript" }),
      Link.configure({
        openOnClick: false,
        autolink: false,
        linkOnPaste: false,
      }),
      TaskList,
      TaskItem.configure({ nested: true }),
    ],
    content: "",
    autofocus: true,
    editable: true,
    onUpdate({ editor }) {
      setLocalContent(editor.getHTML());
    },
  });

  /* load active note into editor */
  useEffect(() => {
    if (!editor || !activeNote) return;

    const incoming = activeNote.content || "";
    setLocalContent(incoming);

    if (editor.getHTML() !== incoming) {
      editor.commands.setContent(incoming, false);
    }
  }, [editor, activeNote]);

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        Loading…
      </div>
    );
  }

  return (
    <div className="h-full flex relative overflow-hidden">
      {/* DESKTOP SIDEBAR */}
      {!isMobile && (
        <>
          <aside
            className="h-full border-r overflow-hidden transition-[width] duration-300"
            style={{ width: sidebarOpen ? SIDEBAR_WIDTH : 0 }}
          >
            <div style={{ width: SIDEBAR_WIDTH }} className="h-full">
              <Sidebar
  notes={notes}
  activeNoteId={activeNote?.id}
  onSelect={setActiveNoteId}
  onCreate={createNote}
  onTitleChange={(id, title) =>
    updateNote(id, { title })
  }
  onDeleteNote={handleDeleteNote}
/>

            </div>
          </aside>

          <Button
            variant="ghost"
            size="icon"
            className="absolute top-3 z-40 transition-all duration-300"
            style={{ left: sidebarOpen ? SIDEBAR_WIDTH + 8 : 8 }}
            onClick={() => setSidebarOpen((s) => !s)}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </>
      )}

      {/* EDITOR */}
      {/* MAIN CONTENT */}
<div className="flex-1 flex justify-center overflow-hidden">
  {/* NO NOTES */}
  {notes.length === 0 && (
    <NoNotesState onCreate={createNote} />
  )}

  {/* NOTES EXIST BUT NONE SELECTED */}
  {notes.length > 0 && !activeNote && (
    <NoActiveNoteState />
  )}

  {/* ACTIVE NOTE */}
  {activeNote && (
    <div className="flex-1 flex flex-col overflow-hidden">
      <EditorToolbar editor={editor} />
      <div className="flex-1 overflow-y-auto">
        <TiptapEditor editor={editor} />
      </div>
    </div>
  )}
</div>


      {/* MOBILE SIDEBAR */}
      {isMobile && (
        <>
          <Button
            variant="ghost"
            size="icon"
            className="fixed top-3 left-3 z-50"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </Button>

          <div
            className={cn(
              "fixed inset-0 z-40 transition-opacity",
              sidebarOpen
                ? "opacity-100 pointer-events-auto"
                : "opacity-0 pointer-events-none"
            )}
          >
            <div
              className="absolute inset-0 bg-black/40"
              onClick={() => setSidebarOpen(false)}
            />

            <aside
              className={cn(
                "absolute left-0 top-0 h-full w-[260px] bg-background border-r transform transition-transform",
                sidebarOpen
                  ? "translate-x-0"
                  : "-translate-x-full"
              )}
            >
              <Sidebar
  notes={notes}
  activeNoteId={activeNote?.id}
  onSelect={(id) => {
    setActiveNoteId(id);
    setSidebarOpen(false);
  }}
  onCreate={() => {
    createNote();
    setSidebarOpen(false);
  }}
  onTitleChange={(id, title) =>
    updateNote(id, { title })
  }
  onDeleteNote={(id) => {
    handleDeleteNote(id);
    setSidebarOpen(false);
  }}
/>

            </aside>
          </div>
        </>
      )}

      {/* SAVE STATUS INDICATOR */}
      {showIndicator && (
        <div
          className={`fixed bottom-4 right-4 z-50 rounded-md border bg-background text-sm shadow transition-all duration-300 ease-in-out ${
            isEntering
              ? "opacity-0 translate-y-2"
              : isExiting
              ? "opacity-0 translate-y-2"
              : "opacity-100 translate-y-0"
          }`}
          style={{
            padding: "0.25rem 0.75rem",
            width: saveStatus === "saving" ? "85px" : "65px",
          }}
        >
          {saveStatus === "saving" ? "Saving…" : "Saved"}
        </div>
      )}
    </div>
  );
}
