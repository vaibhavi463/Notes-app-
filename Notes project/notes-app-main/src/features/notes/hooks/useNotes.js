import { useEffect, useState, useRef } from "react";
import {
  subscribeToNotes,
  createNote,
  updateNote,
  deleteNote,
} from "@/services/notes.service";
import { useAuth } from "@features/auth/hooks/useAuth";

export function useNotes() {
  const { user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeNoteId, setActiveNoteId] = useState(null);
  const pendingNoteIdRef = useRef(null);

  useEffect(() => {
    if (!user) return;

    const unsubscribe = subscribeToNotes(user.uid, (notes) => {
      setNotes(notes);
      setLoading(false);

      // If we're waiting for a newly created note to appear
      if (pendingNoteIdRef.current) {
        const newNote = notes.find(n => n.id === pendingNoteIdRef.current);
        if (newNote) {
          setActiveNoteId(pendingNoteIdRef.current);
          pendingNoteIdRef.current = null;
        }
      }
      // Auto-select first note if nothing selected
      else if (!activeNoteId && notes.length > 0) {
        setActiveNoteId(notes[0].id);
      }
    });

    return unsubscribe;
  }, [user, activeNoteId]);

  const activeNote = notes.find((n) => n.id === activeNoteId);

  return {
    notes,
    loading,
    activeNote,
    setActiveNoteId,
    createNote: async () => {
      const id = await createNote(user.uid);
      pendingNoteIdRef.current = id;
    },
    updateNote,
    deleteNote,
  };
}
