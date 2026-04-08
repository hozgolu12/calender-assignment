import React, { useMemo } from 'react';
import { useCalendar } from '../context/CalendarContext';
import CalendarHeader from './CalendarHeader';
import CalendarGrid from './CalendarGrid';
import NotesPanel from './NotesPanel';
import { format } from 'date-fns';
import styles from './CalendarLayout.module.css';

const images = {
  spring: 'https://images.unsplash.com/photo-1490750967868-8f7d4c5ce7cb?auto=format&fit=crop&w=800&q=80',
  summer: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
  autumn: 'https://images.unsplash.com/photo-1478147427282-58a87a120781?auto=format&fit=crop&w=800&q=80',
  winter: 'https://images.unsplash.com/photo-1445548691888-29007f30df93?auto=format&fit=crop&w=800&q=80',
};

const getSeasonImage = (date: Date) => {
  const month = date.getMonth();
  if (month >= 2 && month <= 4) return images.spring;
  if (month >= 5 && month <= 7) return images.summer;
  if (month >= 8 && month <= 10) return images.autumn;
  return images.winter;
};

const CalendarLayout: React.FC = () => {
  const { currentDate } = useCalendar();
  const heroImage = useMemo(() => getSeasonImage(currentDate), [currentDate]);

  return (
    <div className={styles.container}>
      <main className={styles.calendarCard}>
        <div className={styles.heroSection}>
          <div
            className={styles.heroImage}
            style={{ backgroundImage: `url(${heroImage})` }}
          />
          <div className={styles.heroOverlay}>
            <h1 className={styles.heroMonth}>{format(currentDate, 'MMMM')}</h1>
            <p className={styles.heroYear}>{format(currentDate, 'yyyy')}</p>
          </div>
        </div>

        <div className={styles.calendarSection}>
          <CalendarHeader />
          <CalendarGrid />
        </div>
      </main>

      <aside className={styles.notesSidebar}>
        <NotesPanel />
      </aside>
    </div>
  );
};

export default CalendarLayout;
