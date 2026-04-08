
import CalendarLayout from './components/CalendarLayout';
import { CalendarProvider } from './context/CalendarContext';

function App() {
  return (
    <CalendarProvider>
      <CalendarLayout />
    </CalendarProvider>
  );
}

export default App;
