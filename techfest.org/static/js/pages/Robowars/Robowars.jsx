import React, { useRef } from "react";
import styled from "styled-components";
import { motion, useAnimationControls } from "framer-motion";

import styles from "./Robowars.module.css";
// import flame from "./assets/sparkNew.mp4";
// import gradBgImg from "./assets/gradBgImg.png";
// import TitleText from "./assets/TitleText.png";
// import LeftBot from "./assets/LeftBot.png";
// import RightBot from "./assets/RightBot.png";
// import BotCrash from "./assets/BotCrash.png";
import leftShutter from "./assets/leftShutter.svg";
import rightShutter from "./assets/rightShutter.svg";
import Cards from "./components/Cards.jsx";
import AnimatedHeading from "../../components/AnimatedHeading/AnimatedHeading";
import OurReach from "./components/OurReach.jsx";
import ButtonAnimation from "./components/ButtonAnimation.jsx";
import BotCollision from "./components/BotCollision.jsx";
import botleague from "./assets/botleague.png";
import techolympics from "./assets/techolympics.png";
import flame from "./assets/flame.mp4";

const aboutUsVariants = {
  hidden: {
    opacity: 0,
    y: 200,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeInOut",
    },
  },
};

const Robowars = () => {
  //   const controls = useAnimationControls();

  //   useEffect(() => {
  //     const sequence = async () => {
  //       await controls.start("visible");

  //       controls.start("shaking");
  //     };

  //     sequence();
  //   }, [controls]);
  const resourcesRef = useRef(null);

  const scrollToResources = () => {
    if (resourcesRef.current) {
      const yOffset = -window.innerHeight * 0.2; // stop 30vh from top
      const y =
        resourcesRef.current.getBoundingClientRect().top +
        window.scrollY +
        yOffset;

      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <>
      <AppContainer>
        <HeroSection>
          {/* <HeroBgImg 
          src={gradBgImg} 
          alt='Background Image'
          /> */}

          {/* <TitleImage 
          src={TitleText} 
          alt='International Robowars'
          initial="hidden"
          animate="visible"
          variants={titleVariants}
          /> */}
          <BotCollision />
          <ButtonContainer>
            <ButtonAnimation text="REGISTER NOW" onClick={scrollToResources} />
          </ButtonContainer>
        </HeroSection>

        <div
          className={styles.cont}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={aboutUsVariants}
        >
          <div className={styles.wrapper}>
            <div className={styles.rightPanel}>
              <div className={styles.deadlineText}>
                Registration & Abstract Submission Deadline: <span>20th November, 11:59PM</span>
              </div>
              <div className={`${styles.customBoxWrapper}`}>
                {/* <div className={styles.bgLeft}></div>
                        <div className={styles.bgRight}></div> */}
                <img src={leftShutter} className={styles.leftShutter} alt="" />
                <img
                  src={rightShutter}
                  className={styles.rightShutter}
                  alt=""
                />
                <div className={styles.customBox}>
                  <div className={styles.content}>
                    <AboutUsTitle>ABOUT US</AboutUsTitle>
                    <AboutUsContent>
                      Techfest presents the International Robowars! India's
                      Largest Robot Combat Competition where participants from
                      around the globe battle each other for the coveted
                      Robowars Champion Title. Witness sparks fly as metal
                      crushes metal in the most glorious battles interspersed
                      with magnificent artist performances for non-stop
                      entertainment.
                    </AboutUsContent>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* <ResourcesSection ref={resourcesRef}>
          <AnimatedHeading text="CATEGORIES" />
          <Cards />
        </ResourcesSection> */}
        <div ref={resourcesRef}>
          <ResourcesSection>
            <AnimatedHeading text="CATEGORIES" />
            <Cards />
          </ResourcesSection>
        </div>

        <AnimatedHeading text="INTERNATIONAL COLLABORATIONS" />
        <div className={styles.partners}>
          <div className={styles.partnerItem}>
            <a href="https://olympics.tech" target="_blank">
              <img
                src={techolympics}
                alt="Technical Partner"
                className={styles.partnerimg}
              />
            </a>
            {/* <p className={styles.partnerText}>Technical Partner</p> */}
          </div>
        </div>

        <AnimatedHeading text="TECHNICAL PARTNER" />
        <div className={styles.partners}>
          <div className={styles.partnerItem}>
            <a href="https://www.instagram.com/botleague/" target="_blank">
              <img
                src={botleague}
                alt="International Partner"
                className={styles.partnerimg}
              />
            </a>
            {/* <p className={styles.partnerText}>Technical Partner</p> */}
          </div>
        </div>

        <OurReachSection>
          <AnimatedHeading text="OUR REACH" />
          <OurReach />
        </OurReachSection>

        <div className={styles.contactsContainer}>
          <div className={styles.contact}>
            <span>
              Dhruvam Vaghasiya
              <br />
              <a href="tel:+919359243212">+91 9359243212</a>
              dhruvam@techfest.org
            </span>
            <span>
              Prajwal Talwalkar
              <br />
              <a href="tel:+919423115250">+91 9423115250</a>
              prajwal@techfest.org
            </span>
          </div>
        </div>

        <VideoBackground autoPlay loop muted playsInline>
          <source src={flame} type="video/mp4" />
        </VideoBackground>
      </AppContainer>
    </>
  );
};

export default Robowars;

const AppContainer = styled.div`
  text-align: center;
  background: #1b010c;
  overflow-x: hidden;
  z-index: -1;
`;

const HeroSection = styled.div`
  min-height: 100vh;
  position: relative;
  width: auto;
  height: auto;
  display: flex;
  justify-content: center;
  align-items: center;

  @media (max-width: 1024px) {
    min-height: 0vh;
    height: 60vh;
  }

  @media (max-width: 768px) {
    min-height: 0vh;
    height: 45vh;
  }

  @media (max-width: 480px) {
    min-height: 0vh;
    height: 30vh;
  }
`;

const ButtonContainer = styled.div`
  position: absolute;
  width: 100%;
  bottom: -3rem;
  display: flex;
  justify-content: center;

  @media (max-width: 1024px) {
    bottom: -5rem;
  }

  @media (max-width: 1024px) {
    bottom: -5rem;
  }

  @media (max-width: 480px) {
    bottom: -4rem;
    height: 10vh;
  }
`;

const AboutUsSection = styled(motion.div)`
  position: relative;
  width: 100%;
  min-height: auto;
  top: 10rem;
  display: flex;
  justify-content: center;
  align-items: center;

  @media (max-width: 480px) {
    min-height: 34vh;
  }
`;

const AboutUsTitle = styled.h1`
  position: absolute;
  top: 3px;
  font-size: 40px;
  font-weight: 700;
  color: #fff;

  text-shadow: 0 0 7.7px #fff;

  z-index: 10;

  @media (max-width: 768px) {
    font-size: 30px;
    top: 0.5rem;
  }

  @media (max-width: 480px) {
    font-size: 20px;
    top: 1rem;
  }
`;

const AboutUsContent = styled.span`
  position: absolute;
  font-size: 28px;
  color: #fff;
  margin-top: 3rem;
  line-height: 97%;
  width: 60vw;

  @media (max-width: 1024px) {
    font-size: 24px;
    margin-top: 0;
    top: 6rem;
  }

  @media (max-width: 768px) {
    font-size: 18px;
    margin-top: 0;
    top: 5rem;
  }

  @media (max-width: 480px) {
    font-size: 14px;
    margin-top: 0;
    top: 4rem;
  }
`;

// const ResourcesSection = styled(motion.div).attrs({ ref: null })`
//   min-height: 100vh;
// `;
const ResourcesSection = styled(motion.div)`
  min-height: 8 0vh;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  // align-items: center;
`;

const OurReachSection = styled(motion.div)``;

const InternationalSection = styled(motion.div)`
  min-height: 100vh;
`;

const VideoBackground = styled.video`
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  height: auto;
  z-index: 100;
  object-fit: cover;
  opacity: 0.3; /* blend level with bg color */
  mix-blend-mode: lighten; /* makes it merge with the bg purple/red tones */
  pointer-events: none; /* ensures video doesn't block clicks */

  @media (max-width: 768px) {
    opacity: 0.35;
  }
`;
