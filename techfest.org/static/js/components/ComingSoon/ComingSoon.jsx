// ComingSoon.jsx
import React from "react";
import styles from "./ComingSoon.module.css";

const ComingSoon = () => {
  return (
    <div className={styles.comingSoonContainer}>
      <div className={styles.glow}></div>
      <div className={styles.content}>
        <h1 className={styles.title}>COMING SOON</h1>
        <p className={styles.subtitle}>Prepare to Enter the Virtual Realm</p>
        <div className={styles.loader}>
          <span className={styles.dot}></span>
          <span className={styles.dot}></span>
          <span className={styles.dot}></span>
        </div>
      </div>
    </div>
  );
};

export default ComingSoon;