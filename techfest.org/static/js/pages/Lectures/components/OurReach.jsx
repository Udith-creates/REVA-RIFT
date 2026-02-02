import React from "react";
import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";
import leftReach from "./../../Exhibitions/assets/leftReach.svg";
import rightReach from "./../../Exhibitions/assets/rightReach.svg";
import styles from "./OurReach.module.css";

const ourReachData = [
  { title: "INT'L UNIVERSITIES", count: 500, suffix: "+" },
  { title: "INT'L EXHIBITS", count: 350, suffix: "+" },
  { title: "FOOTFALL", count: 60, suffix: "K+" },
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
