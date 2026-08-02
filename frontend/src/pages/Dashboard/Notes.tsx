import { useState, useEffect } from "react";
import { Plus, Trash2, StickyNote } from "lucide-react";
import * as noteService from "../../services/noteService";
import type { Note } from "../../services/noteService";
import "./Notes.css";

const COLORS = ["#fef9c3", "#dbeafe", "#fce7f3", "#dcfce7", "#f3e8ff"];

const formatDate = (dateString: string) =>
  new Date(dateString).toLocaleDateString("en-US", { month: "short", day: "numeric" });

const Notes = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const data = await noteService.getNotes();
        setNotes(data);
      } catch (error) {
        console.error("Failed to fetch notes:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchNotes();
  }, []);

  const addNote = async () => {
    const randomColor = COLORS[Math.floor(Math.random() * COLORS.length)];
    try {
      const newNote = await noteService.createNote(randomColor);
      setNotes([newNote, ...notes]);
      setEditingId(newNote._id);
    } catch (error) {
      console.error("Failed to create note:", error);
    }
  };

  const handleContentChange = (id: string, content: string) => {
    setNotes(notes.map((note) => (note._id === id ? { ...note, content } : note)));
  };

  const handleBlur = async (id: string) => {
    setEditingId(null);
    const note = notes.find((n) => n._id === id);
    if (!note) return;

    try {
      const updated = await noteService.updateNote(id, note.content);
      setNotes(notes.map((n) => (n._id === id ? updated : n)));
    } catch (error) {
      console.error("Failed to update note:", error);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await noteService.deleteNote(id);
      setNotes(notes.filter((note) => note._id !== id));
    } catch (error) {
      console.error("Failed to delete note:", error);
    }
  };

  if (isLoading) {
    return (
      <div className="notes">
        <p>Loading notes...</p>
      </div>
    );
  }

  return (
    <div className="notes">
      <div className="notes__header">
        <div>
          <h1>Notes</h1>
          <p>{notes.length} notes saved</p>
        </div>

        <button className="notes__add-btn" onClick={addNote}>
          <Plus size={18} />
          New Note
        </button>
      </div>

      {notes.length === 0 ? (
        <div className="notes__empty">
          <StickyNote size={32} />
          <p>No notes yet — jot something down 📝</p>
        </div>
      ) : (
        <div className="notes__grid">
          {notes.map((note) => (
            <div className="note-card" key={note._id} style={{ background: note.color }}>
              <button className="note-card__delete" onClick={() => handleDelete(note._id)}>
                <Trash2 size={15} />
              </button>

              <textarea
                className="note-card__textarea"
                placeholder="Write something..."
                value={note.content}
                autoFocus={editingId === note._id}
                onChange={(e) => handleContentChange(note._id, e.target.value)}
                onBlur={() => handleBlur(note._id)}
              />

              <span className="note-card__date">{formatDate(note.updatedAt)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notes;