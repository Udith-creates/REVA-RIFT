import React, { useEffect, useState } from "react";
import styles from "./InnovationChallenge.module.css";
import bgImage from "./assets/innoChallengebg.webp"; 
import sof from "./assets/sof.jpg";

const InnovationChallenge = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div
      className={styles.ic}
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      <div className={styles.bgOverlay}></div>

      <div className={styles.ic_head}>
        <h1 className={styles.mainHeading}>INNOVATION CHALLENGE</h1>
      </div>

      <div className={styles.icMain}>
        <h1 className={styles.icAbout}>ABOUT THE CHALLENGE</h1>

        <div className={styles.icGen}>
          <section>
            <h2>Innovation for Real-World Challenges - Technology & Creativity for a Better Tomorrow</h2>
            <p>
              With the sole motto of nurturing young talent and promoting
              innovative thinking among school students, Techfest is conducting
              the Innovation Challenge in association with the Science Olympiad
              Foundation (SOF). It is a platform for young visionaries and
              problem solvers to showcase their creativity, ingenuity, and
              technical prowess.
            </p>
          </section>

          <section>
            <h2>Structure</h2>
            <p>
              A special question section of the Techfest-SOF Innovation Challenge
              will be provided in the SOF National Science Olympiad Examination
              (held on 13th November, 27th November, and 11rd December 2025) for
              1st–12th standard students. Answers must be submitted online in the
              given window.
            </p>
          </section>

          <section>
            <h2>Rewards</h2>
            <ul>
              <li>
                Each participant will be awarded a Certificate of Participation
                from SOF-Techfest, IIT Bombay.
              </li>
              <li>
                Top 20 students will be invited to Techfest 2025-26 with an
                accompanying adult on 22-24th December 2025, with accommodation provided by Techfest, IIT Bombay.
              </li>
              <li>
                Winners will be awarded trophies, gifts, certificates, and an
                unforgettable Techfest experience at IIT Bombay.
              </li>
            </ul>
          </section>

          <section>
            <h2>Guidelines</h2>
            <ul>
              <li>
                To participate, read the following problem statement and send your
                answer in the provided document format including your name,
                school, and contact details. Submit your answer on the email
                mentioned on your SOF paper.
              </li>
              <li>
                Answers should be submitted strictly within the given window as
                per the schedule below.
              </li>
            </ul>
          </section>
        </div>

        <div className={styles.sof}>
          <img src={sof} alt="" className={styles.sofImg} />
        </div>

        <div className={styles.icDates}>
          <div className={styles.icDateCard}>
            <div className={styles.icDateTop}>NSO - 13th November</div>
            <div className={styles.icDateBottom}>Submission By: 20th November</div>
          </div>
          <div className={styles.icDateCard}>
            <div className={styles.icDateTop}>NSO - 27th November</div>
            <div className={styles.icDateBottom}>Submission By: 4nd December</div>
          </div>
          <div className={styles.icDateCard}>
            <div className={styles.icDateTop}>NSO - 11rd December</div>
            <div className={styles.icDateBottom}>Submission By: 15th December</div>
          </div>
        </div>

        <div className={styles.icContactSection}>
          <h2>Contact Us</h2>
          <div className={styles.icContactCard}>
            <h3>Yaswitha</h3>
            <p>+91 95151 33019</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InnovationChallenge;
