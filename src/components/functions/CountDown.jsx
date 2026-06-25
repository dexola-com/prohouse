import { useState, useEffect, useRef } from "react";

function CountDown({ h, m, s }) {
  const [hours, setHours] = useState(h);
  const [minutes, setMinutes] = useState(m);
  const [seconds, setSeconds] = useState(s);
  const timerRef = useRef(null);

  useEffect(() => {
    // Store mutable values in a ref so the interval always reads fresh values
    const state = { hours, minutes, seconds };

    timerRef.current = setInterval(() => {
      if (
        state.hours === 0 &&
        state.minutes === 0 &&
        state.seconds === 0
      ) {
        clearInterval(timerRef.current);
        return;
      }

      if (state.seconds > 0) {
        state.seconds -= 1;
      } else if (state.minutes > 0) {
        state.minutes -= 1;
        state.seconds = 59;
      } else if (state.hours > 0) {
        state.hours -= 1;
        state.minutes = 59;
        state.seconds = 59;
      }

      setHours(state.hours);
      setMinutes(state.minutes);
      setSeconds(state.seconds);
    }, 1000);

    return () => clearInterval(timerRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pad = (n) => String(n).padStart(2, "0");

  return (
    <h6 className="text-white">
      {pad(hours)}h : {pad(minutes)}m : {pad(seconds)}s
    </h6>
  );
}

export default CountDown;
