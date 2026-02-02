import React from "react";
import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";
import leftReach from "./../assets/leftReach.svg";
import rightReach from "./../assets/rightReach.svg";
import styles from "./OurReach.module.css";

const ourReachData = [
  { title: "PRIZE MONEY", count: 10, suffix: "L+" },
  { title: "INTERNATIONAL COUNTRIES", count: 25, suffix: "+" },
  { title: "AUDIENCE", count: 7, suffix: "K+" },
];

const OurReach = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <div ref={ref} className={styles.ourReach}>
      {ourReachData.map((item, index) => (
        <div key={index} className={styles.reachCard}>
          <img
            src={leftReach}
            alt="left"
            className={`${styles.reachImg} ${
              inView ? styles.leftMove : styles.center
            }`}
          />
          <div className={`${styles.reachText} ${inView ? styles.textVisible : ""}`}>
            {item.title}
            <br />
            {inView && (
              <CountUp
                end={item.count}
                duration={2}
                separator=","
                suffix={item.suffix}
              />
            )}
          </div>
          <img
            src={rightReach}
            alt="right"
            className={`${styles.reachImg} ${
              inView ? styles.rightMove : styles.center
            }`}
          />
        </div>
      ))}
    </div>
  );
};

export default OurReach;
