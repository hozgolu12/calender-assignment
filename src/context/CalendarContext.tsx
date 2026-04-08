import React, { createContext, useContext, useState, useEffect } from 'react';

export type Note = {
  id: string;
  text: string;
  dateKey: string; // MM-YYYY for month general, or YYYY-MM-DD for specific day, or YYYY-MM-DD_YYYY-MM-DD for range
};

interface CalendarContextType {
  currentDate: Date;
  setCurrentDate: React.Dispatch<React.SetStateAction<Date>>;
  selectionStart: Date | null;
  setSelectionStart: React.Dispatch<React.SetStateAction<Date | null>>;
  selectionEnd: Date | null;
  setSelectionEnd: React.Dispatch<React.SetStateAction<Date | null>>;
  hoverDate: Date | null;
  setHoverDate: React.Dispatch<React.SetStateAction<Date | null>>;
  notes: Note[];
  addNote: (note: Omit<Note, 'id'>) => void;
  deleteNote: (id: string) => void;
}

const CalendarContext = createContext<CalendarContextType | undefined>(undefined);

export const CalendarProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentDate, setCurrentDate] = useState<Date>(() => {
    const saved = localStorage.getItem('calendar_currentDate');
    return saved ? new Date(saved) : new Date();
  });
  const [selectionStart, setSelectionStart] = useState<Date | null>(() => {
    const saved = localStorage.getItem('calendar_selectionStart');
    return saved ? new Date(saved) : null;
  });
  const [selectionEnd, setSelectionEnd] = useState<Date | null>(() => {
    const saved = localStorage.getItem('calendar_selectionEnd');
    return saved ? new Date(saved) : null;
  });
  const [hoverDate, setHoverDate] = useState<Date | null>(null);

  useEffect(() => {
    localStorage.setItem('calendar_currentDate', currentDate.toISOString());
  }, [currentDate]);

  useEffect(() => {
    if (selectionStart) {
      localStorage.setItem('calendar_selectionStart', selectionStart.toISOString());
    } else {
      localStorage.removeItem('calendar_selectionStart');
    }
  }, [selectionStart]);

  useEffect(() => {
    if (selectionEnd) {
      localStorage.setItem('calendar_selectionEnd', selectionEnd.toISOString());
    } else {
      localStorage.removeItem('calendar_selectionEnd');
    }
  }, [selectionEnd]);

  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem('calendar_notes');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('calendar_notes', JSON.stringify(notes));
  }, [notes]);

  const addNote = (noteData: Omit<Note, 'id'>) => {
    const newNote: Note = {
      ...noteData,
      id: Math.random().toString(36).substr(2, 9),
    };
    setNotes((prev) => [...prev, newNote]);
  };

  const deleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <CalendarContext.Provider
      value={{
        currentDate,
        setCurrentDate,
        selectionStart,
        setSelectionStart,
        selectionEnd,
        setSelectionEnd,
        hoverDate,
        setHoverDate,
        notes,
        addNote,
        deleteNote,
      }}
    >
      {children}
    </CalendarContext.Provider>
  );
};

export const useCalendar = () => {
  const context = useContext(CalendarContext);
  if (context === undefined) {
    throw new Error('useCalendar must be used within a CalendarProvider');
  }
  return context;
};
