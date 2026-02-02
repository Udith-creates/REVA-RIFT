import React from "react";
import styles from "./BackgroundAnimation.module.css";
import { Link } from "react-router-dom";
import shadow from "./assets/shadow.svg";
import buildingBack from "./assets/backgroundBack.png";
import buildingFront from "./assets/buildingFront.png";
import bgImage from "./assets/landingBg1.jpg";
import blimp from "./assets/blimp.png";
import udanKhatola from "./assets/udanKhatola.png"
import car from "./assets/car.png"

const BackgroundAnimation = () => {
  return (
    <div
      className={styles.scrollingWrapper}
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Back Buildings */}
      <div
        className={`${styles.buildings} ${styles.buildingsBack}`}
        style={{ backgroundImage: `url(${buildingBack})` }}
      ></div>

      {/* Front Buildings */}
      <div
        className={`${styles.buildings} ${styles.buildingsFront}`}
        style={{ backgroundImage: `url(${buildingFront})` }}
      ></div>

      {/* Shadow */}
      <div
        className={`${styles.buildings} ${styles.shadowTrack}`}
        style={{ backgroundImage: `url(${shadow})` }}
      ></div>

      {/* Blimp */}
      {/* <div className={styles.blimp}>
        <img src={blimp} alt="blimp" />
      </div> */}

      {/* udanKhatola */}
      <div className={styles.udanKhatola}>
        <img src={udanKhatola} alt="udanKhatola" />
      </div>

      {/* car */}
      <div className={styles.car}>
        <img src={car} alt="car" />
      </div>

      

      <div className={styles.path}></div>
    </div>
  );
};

export default BackgroundAnimation;
