import { Button } from "@ui/button";
import { Sun, Moon } from "lucide-react";
import NoteListItem from "@features/notes/components/NoteListItem";
import UserProfile from "./UserProfile";
import { useTheme } from "../theme";

export default function Sidebar({
  notes,
  activeNoteId,
  onSelect,
  onCreate,
  onTitleChange,
  onDeleteNote,
}) {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="h-full flex flex-col">
      {/* Top section with New Note button and notes list */}
      <div className="flex-1 flex flex-col p-3 gap-3 overflow-hidden">
        <div className="flex gap-2">
          <Button onClick={onCreate} className="flex-1">New note</Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-1">
          {notes.map((note) => (
            <NoteListItem
              key={note.id}
              note={note}
              isActive={note.id === activeNoteId}
              onSelect={() => onSelect(note.id)}
              onTitleChange={onTitleChange}
              onDelete={onDeleteNote}
            />
          ))}
        </div>
      </div>

      {/* Fixed user profile at bottom */}
      <UserProfile />
    </div>
  );
}
