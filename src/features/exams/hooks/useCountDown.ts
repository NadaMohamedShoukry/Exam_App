// hooks/useCountdown.ts
import { useEffect, useState } from "react";

function useCountDown(key: string, minutes: number) {
  // the end time is saved, so a refresh doesn't restart the timer
  const [endAt] = useState(() => {
    const saved = Number(sessionStorage.getItem(key));
    const value = saved || Date.now() + minutes * 60_000;
    sessionStorage.setItem(key, String(value));
    return value;
  });
  const [now, setNow] = useState(Date.now);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  return {
    seconds: Math.max(0, Math.round((endAt - now) / 1000)),
    startedAt: new Date(endAt - minutes * 60_000).toISOString(),
  };
}
export default useCountDown;
