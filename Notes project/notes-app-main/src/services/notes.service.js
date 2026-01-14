import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "./firebase";

const NOTES_COLLECTION = "notes";

/**
 * Real-time subscription to user notes
 */
export function subscribeToNotes(userId, callback) {
  const q = query(
    collection(db, NOTES_COLLECTION),
    where("ownerId", "==", userId)
  );

  return onSnapshot(q, (snapshot) => {
    const notes = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    callback(notes);
  });
}

/**
 * Create a new note
 */
export async function createNote(userId) {
  const docRef = await addDoc(collection(db, NOTES_COLLECTION), {
    title: "Untitled",
    content: "",
    ownerId: userId,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  return docRef.id;
}

/**
 * Update a note
 */
export function updateNote(noteId, data) {
  const ref = doc(db, NOTES_COLLECTION, noteId);
  return updateDoc(ref, {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

/**
 * Delete a note
 */
export function deleteNote(noteId) {
  const ref = doc(db, NOTES_COLLECTION, noteId);
  return deleteDoc(ref);
}
