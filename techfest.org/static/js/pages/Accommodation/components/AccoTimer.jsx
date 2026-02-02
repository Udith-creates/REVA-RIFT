import React, { useEffect, useState } from "react";
import styles from "./AccoTimer.module.css";

const HomeTimer = () => {
  // deadline here (YYYY-MM-DD HH:MM:SS)
  const targetDate = new Date("2025-11-21T11:59:59").getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const diff = targetDate - now;

      if (diff <= 0) {
        clearInterval(interval);
        setTimeLeft({ days: "00", hours: "00", minutes: "00", seconds: "00" });
        return;
      }

      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({
        days: d.toString().padStart(2, "0"),
        hours: h.toString().padStart(2, "0"),
        minutes: m.toString().padStart(2, "0"),
        seconds: s.toString().padStart(2, "0"),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <div className={styles.timerContainer}>
      <h3 className={styles.heading}>Accommodation Closing In</h3>
      <div className={styles.timer}>
        <div className={styles.box}><span>{timeLeft.days}</span><p>Days</p></div>
        <div className={styles.box}><span>{timeLeft.hours}</span><p>Hours</p></div>
        <div className={styles.box}><span>{timeLeft.minutes}</span><p>Minutes</p></div>
        <div className={styles.box}><span>{timeLeft.seconds}</span><p>Seconds</p></div>
      </div>
    </div>
  );
};

export default HomeTimer;
