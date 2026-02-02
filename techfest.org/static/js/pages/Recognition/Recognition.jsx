import React, { useEffect, useRef } from "react";
import styles from "./Recognition.module.css";

// Patronage images
import p1 from "./assets/unesco.png";
import p2 from "./assets/unicef.png";
import p3 from "./assets/makeinindia.png";
import p4 from "./assets/cee.png";
import p5 from "./assets/sayen.png";

// Recognition & Leaders Appreciation
import guiness from "./assets/guiness.png";
import pm from "./assets/pm.png";
import kalam from "./assets/apj.png";
import parrikar from "./assets/manohar.png";

const Recognition = () => {
  const patronagesRef = useRef(null);

  useEffect(() => {
    const container = patronagesRef.current;
    let scrollAmount = 0;

    const autoScroll = () => {
      if (container) {
        scrollAmount += 180; // move by roughly one card
        if (scrollAmount >= container.scrollWidth - container.clientWidth) {
          scrollAmount = 0; // reset to start
        }
        container.scrollTo({
          left: scrollAmount,
          behavior: "smooth",
        });
      }
    };

    const interval = setInterval(autoScroll, 3000); // every 3 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.container}>
      {/* Patronages Section */}
      <h1 className={styles.sectionTitle}>Patronages over the Years</h1>
      <div className={styles.patronages} ref={patronagesRef}>
        <div className={styles.patronCard}>
          <img src={p1} alt="Patronage 1" />
          <p>For promotion of Technical Knowledge</p>
        </div>
        <div className={styles.patronCard}>
          <img src={p2} alt="Patronage 2" />
          <p>For various social causes taken up</p>
        </div>
        <div className={styles.patronCard}>
          <img src={p3} alt="Patronage 3" />
          <p>For its Innovation Challenge</p>
        </div>
        <div className={styles.patronCard}>
          <img src={p4} alt="Patronage 4" />
          <p>For Environment Education</p>
        </div>
        <div className={styles.patronCard}>
          <img src={p5} alt="Patronage 5" />
          <p>For initiatives towards the Environment</p>
        </div>
      </div>

      {/* Recognition & Leader's Appreciation */}
      <div className={styles.mainContent}>
        <div className={styles.left}>
          <h1 className={styles.subTitle}>Recognition</h1>
          <img src={guiness} alt="Guinness World Record" />
        </div>

        <div className={styles.right}>
          <h1 className={styles.subTitle}>Leader's Appreciation</h1>
          <div className={styles.leaders}>
            <img src={pm} alt="Prime Minister Message" />
            <img src={kalam} alt="APJ Abdul Kalam Tweet" />
            <img src={parrikar} alt="Manohar Parrikar Tweet" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Recognition;
