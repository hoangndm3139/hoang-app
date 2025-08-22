import { useState, useEffect } from 'react';

function useTimeOfDay() {
  const [timeOfDay, setTimeOfDay] = useState('');

  useEffect(() => {
    const updateTimeOfDay = () => {
      const hour = new Date().getHours();
      if (hour >= 6 && hour < 12) {
        setTimeOfDay('morning');
      } else if (hour >= 12 && hour < 18) {
        setTimeOfDay('afternoon');
      } else {
        setTimeOfDay('night');
      }
    };
    updateTimeOfDay();
    const intervalId = setInterval(updateTimeOfDay, 60 * 60 * 1000); 
    return () => clearInterval(intervalId);
  }, []);

  return timeOfDay;
}

export default useTimeOfDay;
