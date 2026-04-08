import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useCalendar } from '../context/CalendarContext';
import { format, addMonths, subMonths } from 'date-fns';
import styles from './CalendarHeader.module.css';

const CalendarHeader: React.FC = () => {
  const { currentDate, setCurrentDate } = useCalendar();

  const handlePrevMonth = () => {
    setCurrentDate(subMonths(currentDate, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(addMonths(currentDate, 1));
  };

  return (
    <div className={styles.header}>
      <h2 className={styles.currentMonth}>
        {format(currentDate, 'MMMM yyyy')}
      </h2>
      <div className={styles.controls}>
        <button onClick={handlePrevMonth} className={styles.iconButton} aria-label="Previous month">
          <ChevronLeft size={20} />
        </button>
        <button onClick={handleNextMonth} className={styles.iconButton} aria-label="Next month">
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default CalendarHeader;
