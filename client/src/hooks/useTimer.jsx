import { useEffect, useRef, useCallback } from "react";

/**
 * useTimer — countdown hook
 * @param {number} duration   — seconds to count down
 * @param {function} onTick   — called every second with (timeLeft)
 * @param {function} onExpire — called when timer reaches 0
 * @param {boolean} active    — whether timer is running
 */
const useTimer = (duration, onTick, onExpire, active = true) => {
  const intervalRef = useRef(null);
  const timeRef = useRef(duration);
  const onExpireRef = useRef(onExpire);
  const onTickRef = useRef(onTick);

  // Keep refs in sync
  useEffect(() => { onExpireRef.current = onExpire; }, [onExpire]);
  useEffect(() => { onTickRef.current = onTick; }, [onTick]);

  const clear = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!active) { clear(); return; }

    timeRef.current = duration;

    intervalRef.current = setInterval(() => {
      timeRef.current -= 1;
      onTickRef.current?.(timeRef.current);
      if (timeRef.current <= 0) {
        clear();
        onExpireRef.current?.();
      }
    }, 1000);

    return clear;
  }, [duration, active, clear]);

  return { clear };
};

export default useTimer;
