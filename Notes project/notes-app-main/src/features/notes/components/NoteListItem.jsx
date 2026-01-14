import { useState } from "react";
import { Trash2, Pencil } from "lucide-react";
import { cn } from "@lib/utils";
import { Button } from "@ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@ui/dialog";

function stripHtml(html) {
  const div = document.createElement("div");
  div.innerHTML = html || "";
  return div.textContent || "";
}

export default function NoteListItem({
  note,
  isActive,
  onSelect,
  onTitleChange,
  onDelete,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(note.title);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const preview = stripHtml(note.content).slice(0, 80).trim();

  function commitTitle() {
    const next = draftTitle.trim() || "Untitled";
    setIsEditing(false);
    if (next !== note.title) {
      onTitleChange(note.id, next);
    }
  }

  return (
    <>
      <div
        onClick={onSelect}
        className={cn(
          "group relative w-full rounded-lg px-4 py-3 text-left transition-all duration-200 cursor-pointer border",
          isActive
            ? "bg-foreground/5 border-foreground/10 shadow-sm"
            : "bg-background border-transparent hover:bg-foreground/[0.03] hover:border-foreground/5"
        )}
      >
        {/* Action buttons */}
        <div className="absolute right-2 top-2 flex gap-1">
          {/* Edit button (mobile only) */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsEditing(true);
            }}
            className={cn(
              "md:hidden rounded-md p-1.5 transition-all duration-200",
              "hover:bg-foreground/10"
            )}
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
          
          {/* Delete button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setConfirmOpen(true);
            }}
            className={cn(
              "rounded-md p-1.5 transition-all duration-200",
              "opacity-100 md:opacity-0 md:group-hover:opacity-100",
              "hover:bg-foreground/10"
            )}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Content */}
        <div className="pr-16 md:pr-8">{/* Title */}
          {/* Title */}
          {isEditing ? (
            <>
              <input
                autoFocus
                value={draftTitle}
                onChange={(e) => setDraftTitle(e.target.value)}
                onBlur={commitTitle}
                onKeyDown={(e) => {
                  if (e.key === "Enter") commitTitle();
                  if (e.key === "Escape") {
                    setIsEditing(false);
                    setDraftTitle(note.title);
                  }
                  e.stopPropagation();
                }}
                onClick={(e) => e.stopPropagation()}
                className="w-full bg-transparent font-semibold text-sm outline-none ring-1 ring-foreground/20 rounded px-1 -mx-1 mb-1"
              />
              {/* Preview shown during editing */}
              <p className={cn(
                "text-xs truncate leading-relaxed",
                preview 
                  ? "text-muted-foreground/70" 
                  : "text-muted-foreground/50 italic"
              )}>
                {preview || "Empty"}
              </p>
            </>
          ) : (
            <div
              onDoubleClick={(e) => {
                e.stopPropagation();
                setIsEditing(true);
              }}
            >
              <h3 className={cn(
                "font-semibold text-sm truncate mb-1 transition-colors",
                isActive ? "text-foreground" : "text-foreground/90"
              )}>
                {note.title || "Untitled"}
              </h3>

              {/* Preview or Empty indicator */}
              <p className={cn(
                "text-xs truncate leading-relaxed",
                preview 
                  ? "text-muted-foreground/70" 
                  : "text-muted-foreground/50 italic"
              )}>
                {preview || "Empty"}
              </p>
              
              {/* Timestamp placeholder - can add later */}
              {/* <p className="text-[10px] text-muted-foreground/50 mt-1.5">
                {formatTimestamp(note.updatedAt)}
              </p> */}
            </div>
          )}
        </div>
      </div>

      {/* Delete confirmation dialog */}
      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete this note?</DialogTitle>
          </DialogHeader>

          <p className="text-sm text-muted-foreground">
            This action cannot be undone.
          </p>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setConfirmOpen(false)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              className="text-white"
              onClick={() => {
                setConfirmOpen(false);
                onDelete(note.id);
              }}
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
