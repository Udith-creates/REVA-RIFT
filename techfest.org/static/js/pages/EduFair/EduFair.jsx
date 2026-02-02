import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import styles from "./EduFair.module.css";
import AnimatedHeading from "../../components/AnimatedHeading/AnimatedHeading";

import BgImg from "./assets/BgImg.svg";
import leftShutter from "./assets/leftShutter.svg";
// import rightShutter from "./assets/rightShutter.svg";
import discription from "./assets/discription.svg";

import Perks from "./Components/Perks";
import ButtonAnimation from "./Components/ButtonAnimation";

// 1. Import all images individually
import adelphi from './assets/ClgLogos/ADELPHI.png';
import eduMintra from './assets/ClgLogos/EduMintra.png';
// import pillai from './assets/ClgLogos/pillai.png';


import globalUniSystem from './assets/ClgLogos/Global university System.png';
import johnsHopkins from './assets/ClgLogos/Johns Hopkins.png';
import kit from './assets/ClgLogos/KIT.png';
import lim from './assets/ClgLogos/LIM.png';
import mercerUni from './assets/ClgLogos/Mercer university.png';
import naba from './assets/ClgLogos/NABA.png';
import ntuSingapore from './assets/ClgLogos/NTU Singapore.png';
import ntu from './assets/ClgLogos/NTU.png';
import nus from './assets/ClgLogos/NUS.png';
import shorelight from './assets/ClgLogos/Shorelight Education.png';
import templeUni from './assets/ClgLogos/Temple university.png';
import uniBradford from './assets/ClgLogos/university of BRADFORD.png';
import uniDayton from './assets/ClgLogos/university of Dayton.png';
import uniDelaware from './assets/ClgLogos/University of Delaware.png';
import uniPlymouth from './assets/ClgLogos/university of plymouth.png';
import uniWindsor from './assets/ClgLogos/university of Windsor.png';
import utSanAntonio from './assets/ClgLogos/UT San Antonio.png';

// 2. Put them in an array
const logoList = [
  adelphi,
  eduMintra,
  globalUniSystem,
  johnsHopkins,
  kit,
  lim,
  mercerUni,
  naba,
  ntuSingapore,
  ntu,
  nus,
  shorelight,
  templeUni,
  uniBradford,
  uniDayton,
  uniDelaware,
  uniPlymouth,
  uniWindsor,
  utSanAntonio,
  // pillai,
];


const EduFair = () => {
  const [blur, setBlur] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxBlur = 9;
      setBlur(Math.min(scrollY / 80, maxBlur));
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const openForm = () => {
    window.open('https://forms.gle/qjr6MsHHEfr1GRQQ7', '_blank')
  }

  return (
    <>
      <section className={styles.landing}>
        <ButtonAnimation text='REGISTER NOW' onClick={openForm} />
        <div
          className={styles.bgImage}
          style={{
            backgroundImage: `url(${BgImg})`,
            filter: `blur(${blur}px)`,
          }}
        >
        </div>
        {/* <div className={styles.overlay}>
          <h1>
            Education <br /> Fair
          </h1>
        </div> */}
      </section>

      <div className={styles.EduContainer}>
        <div className={styles.descriptionContainer}>
          <img
            src={discription}
            alt="EduFair Description Background"
            className={styles.descriptionBg}
          />
        </div>

        <AnimatedHeading text="perks" />
        <Perks />

        <motion.div
          className={styles.venueContainer}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p>
            VENUE : <span>IIT BOMBAY</span>
          </p>
          <p>
            DATE : <span>22 TO 24 DECEMBER</span>
          </p>
        </motion.div>

        <div className={styles.colleges}>
          <AnimatedHeading text='INTERNATIONAL COLLEGES' />

          <div className={styles.logosGrid}>
            {logoList.map((logo, index) => (
              <div key={index} className={styles.clgCard}>
                <img
                  src={logo}
                  alt={`University Logo ${index + 1}`}
                  className={styles.clgImage}
                />
              </div>
            ))}
          </div>
        </div>

        <div className={styles.contact}>
          <span>
            Tarachand Sharma
            <br />
            <a href="tel:+918000389245">+91 8000389245</a>
            <br />
            tarachand@techfest.org
          </span>
          <span>
            Anurag Etarvi
            <br />
            <a href="tel:+918394066010">+91 8394066010</a>
            <br />
            anurag@techfest.org
          </span>
          {/* <span>
            ............
            <br />
            <a href="tel:+91........">+91 ..........</a>
            <br />
            ............
          </span> */}
        </div>
      </div>
    </>
  );
};

export default EduFair;
