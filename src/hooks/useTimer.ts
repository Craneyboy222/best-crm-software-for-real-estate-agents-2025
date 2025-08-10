import { useState, useEffect } from 'react';

export const useTimer = (initialTime: number = 0) => {
  const [time, setTime] = useState(initialTime);
  const [active, setActive] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (active) {
      interval = setInterval(() => {
        setTime(prevTime => prevTime + 1);
      }, 1000);
    } else if (!active && time !== 0 && interval) {
      clearInterval(interval);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [active, time]);

  const start = () => setActive(true);
  const stop = () => setActive(false);
  const reset = () => setTime(initialTime);

  return { time, start, stop, reset };
};