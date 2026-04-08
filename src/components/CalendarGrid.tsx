import React from 'react';
import { 
  startOfMonth, endOfMonth, startOfWeek, endOfWeek, 
  eachDayOfInterval, format, isSameMonth, isToday, 
  isSameDay, isWithinInterval, isBefore 
} from 'date-fns';
import { useCalendar } from '../context/CalendarContext';
import styles from './CalendarGrid.module.css';

const CalendarGrid: React.FC = () => {
  const { 
    currentDate, selectionStart, selectionEnd, 
    setSelectionStart, setSelectionEnd, hoverDate, setHoverDate 
  } = useCalendar();

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const days = eachDayOfInterval({ start: startDate, end: endDate });
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const handleDateClick = (day: Date) => {
    if (!selectionStart || (selectionStart && selectionEnd)) {
      setSelectionStart(day);
      setSelectionEnd(null);
    } else if (selectionStart && !selectionEnd) {
      if (isBefore(day, selectionStart)) {
        setSelectionStart(day);
      } else {
        setSelectionEnd(day);
      }
    }
  };

  const handleDateHover = (day: Date) => {
    if (selectionStart && !selectionEnd) {
      setHoverDate(day);
    }
  };

  const handleMouseLeave = () => {
    setHoverDate(null);
  };

  return (
    <div className={styles.gridContainer} onMouseLeave={handleMouseLeave}>
      <div className={styles.weekDays}>
        {weekDays.map(day => (
          <div key={day} className={styles.weekDay}>{day}</div>
        ))}
      </div>
      
      <div className={styles.daysGrid}>
        {days.map(day => {
          const isCurrentMonth = isSameMonth(day, monthStart);
          const isSelectedStart = selectionStart && isSameDay(day, selectionStart);
          const isSelectedEnd = selectionEnd && isSameDay(day, selectionEnd);
          
          let inRange = false;
          if (selectionStart && selectionEnd) {
            inRange = isWithinInterval(day, { start: selectionStart, end: selectionEnd });
          } else if (selectionStart && hoverDate) {
            const start = isBefore(selectionStart, hoverDate) ? selectionStart : hoverDate;
            const end = isBefore(selectionStart, hoverDate) ? hoverDate : selectionStart;
            inRange = isWithinInterval(day, { start, end });
          }

          const isRangeStart = selectionStart && isSameDay(day, selectionStart);
          const isRangeEnd = (selectionEnd && isSameDay(day, selectionEnd)) || (hoverDate && !selectionEnd && isSameDay(day, hoverDate));

          return (
            <div 
              key={day.toString()} 
              className={`
                ${styles.dayWrapper} 
                ${inRange ? styles.inRange : ''}
                ${isRangeStart && (selectionEnd || hoverDate) ? styles.rangeStart : ''}
                ${isRangeEnd && selectionStart ? styles.rangeEnd : ''}
              `}
              onClick={() => handleDateClick(day)}
              onMouseEnter={() => handleDateHover(day)}
            >
              <div 
                className={`
                  ${styles.dayCell}
                  ${!isCurrentMonth ? styles.offsetMonth : ''}
                  ${isToday(day) ? styles.today : ''}
                  ${isSelectedStart || isSelectedEnd ? styles.selected : ''}
                `}
              >
                {format(day, 'd')}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarGrid;
