import React, { useState, useMemo } from 'react';
import { useCalendar, type Note } from '../context/CalendarContext';
import { format } from 'date-fns';
import { Plus, Trash2, StickyNote } from 'lucide-react';
import styles from './NotesPanel.module.css';

const NotesPanel: React.FC = () => {
  const { notes, addNote, deleteNote, currentDate, selectionStart, selectionEnd } = useCalendar();
  const [newNoteText, setNewNoteText] = useState('');

  // Determine current active context
  const contextKey = useMemo(() => {
    if (selectionStart && selectionEnd) {
      return `${format(selectionStart, 'yyyy-MM-dd')}_${format(selectionEnd, 'yyyy-MM-dd')}`;
    }
    if (selectionStart) {
      return format(selectionStart, 'yyyy-MM-dd');
    }
    return format(currentDate, 'MM-yyyy');
  }, [currentDate, selectionStart, selectionEnd]);

  const contextTitle = useMemo(() => {
    if (selectionStart && selectionEnd) {
      return `${format(selectionStart, 'MMM d')} - ${format(selectionEnd, 'MMM d')}`;
    }
    if (selectionStart) {
      return format(selectionStart, 'MMMM d, yyyy');
    }
    return `${format(currentDate, 'MMMM yyyy')} Memos`;
  }, [currentDate, selectionStart, selectionEnd]);

  const activeNotes = useMemo(() => {
    return notes.filter(n => n.dateKey === contextKey);
  }, [notes, contextKey]);

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;

    addNote({
      text: newNoteText.trim(),
      dateKey: contextKey
    });
    setNewNoteText('');
  };

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <StickyNote size={20} className={styles.icon} />
        <h3 className={styles.title}>{contextTitle}</h3>
      </div>
      
      <div className={styles.notesList}>
        {activeNotes.length === 0 ? (
          <div className={styles.emptyState}>
            <p>No notes for this selection.</p>
          </div>
        ) : (
          activeNotes.map((note: Note) => (
            <div key={note.id} className={styles.noteItem}>
              <p className={styles.noteText}>{note.text}</p>
              <button 
                onClick={() => deleteNote(note.id)} 
                className={styles.deleteButton}
                aria-label="Delete note"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))
        )}
      </div>

      <form onSubmit={handleAddNote} className={styles.inputForm}>
        <input
          type="text"
          value={newNoteText}
          onChange={(e) => setNewNoteText(e.target.value)}
          placeholder="Jot something down..."
          className={styles.inputField}
        />
        <button 
          type="submit" 
          disabled={!newNoteText.trim()}
          className={styles.addButton}
          aria-label="Add note"
        >
          <Plus size={20} />
        </button>
      </form>
    </div>
  );
};

export default NotesPanel;
