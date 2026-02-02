import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import styles from "./Summit.module.css";
import AnimatedHeading from "../../components/AnimatedHeading/AnimatedHeading";

import gen1 from "./assets/gen1.svg";
import gen2 from "./assets/gen2.svg";
import gen3 from "./assets/gen3.svg";
import Summitbg from "./assets/Summit.svg";
import Perks from "./components/Perks";
import Carousel from "./components/Carousel";
import frame from "./assets/frame.svg";
import Rectangle from "./assets/rectangle.svg";

import { useNavigate } from "react-router-dom";
import { UserAuth } from "../../context/AuthContext";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SummitTimer from "./components/SummitTimer.jsx";

import speaker1 from "./assets/speaker1.png";
import speaker2 from "./assets/speaker2.png";
import speaker3 from "./assets/speaker3.png";
import speaker4 from "./assets/speaker4.png";
import speaker5 from "./assets/speaker5.png";
import speaker6 from "./assets/speaker6.png";
import speaker7 from "./assets/speaker7.png";

import styled from "styled-components";
import mmc from "./assets/MMC.svg";
import SeatsCounter from "./components/SeatsCounter.jsx";

const botsData = [
  {
    id: 1,
    image: speaker1,
    name: "Tyaga Iyer",
    description: "IDFC First Bank CTO",
  },
  {
    id: 2,
    image: speaker2,
    name: "Pushparanjan Malajure",
    description: "Marsh Mclennan Operations GCC Leader",
  },
  {
    id: 3,
    image: speaker3,
    name: "Ambarish Kenghe",
    description: "Angel One Group CEO",
  },
  {
    id: 4,
    image: speaker4,
    name: "Pankaj Gupta",
    description: "Godrej Finance MD & CEO",
  },
  {
    id: 5,
    image: speaker5,
    name: "Suresh Mansharamani",
    description: "Founder of Tajurba",
  },
  { id: 6, image: speaker6, name: "Naveen Tewari", description: "InMobi CEO" },
  {
    id: 7,
    image: speaker7,
    name: "Ganesh AR",
    description: "CTO, Jio Financial Services",
  },
];

const Summit = () => {
  const { user, googleSignIn } = UserAuth();
  const navigate = useNavigate();
  const [blur, setBlur] = useState(0);
  const [isRegistered, setIsRegistered] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 700);

  useEffect(() => {
    const checkRegistration = async () => {
      if (user?.email) {
        try {
          const res = await fetch(
            `https://techfest.org/api/checkSummitRegistration/?email=${user.email}`
          );
          const data = await res.json();
          setIsRegistered(data.registered);
        } catch (err) {
          console.error(err);
        }
      }
    };
    checkRegistration();
  }, [user]);

  const handleRegisterClick = async () => {
    if (!user) {
      try {
        await googleSignIn();
      } catch (error) {
        toast.error("Login failed. Please try again.");
        return;
      }
    }
    if (isRegistered) {
      window.open("https://konfhub.com/summit25", "_blank");
    } else {
      navigate("/summit/register");
    }
  };

  // Scroll Blur Effect
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxBlur = 9;
      setBlur(Math.min(scrollY / 80, maxBlur));
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Mobile Carousel (changed: show images in a wrapped row instead of sliding)
  const MobileCarousel = ({ images }) => {
    const headings = ["AI Summit", "Industry 4.0", "Fintech Summit"];
    return (
      <div className={styles.mobileCarouselRow}>
        {images.map((item, index) => (
          <div key={index} className={styles.mobileCarouselItem}>
            <h3 className={styles.mobileCarouselHeading}>{headings[index]}</h3>
            <img
              src={item}
              alt={headings[index]}
              className={styles.mobileCarouselImg}
            />
          </div>
        ))}
      </div>
    );
  };

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 700);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <section className={styles.landing}>
        <div
          className={styles.bgImage}
          style={{
            backgroundImage: `url(${Summitbg})`,
            filter: `blur(${blur + 2}px)`,
          }}
        ></div>
        <div className={styles.register}>
          <h1 onClick={handleRegisterClick} style={{ cursor: "pointer" }}>
            {isRegistered ? "PAY NOW" : "REGISTER NOW"}
          </h1>
        </div>
        {/* <SeatsCounter initialCount={290} finalCount={11} /> */}
        <div className={styles.overlay}>
          <h1>
            INTERNATIONAL <br /> SUMMIT
          </h1>

          {/* <SummitTimer className={styles.timer} /> */}
        </div>

        <MMC src={mmc} alt="mmc"></MMC>
        <div className={styles.sponsorCarousel}>
          <Carousel />
        </div>
      </section>

      <div className={styles.SummitContainer}>
        <AnimatedHeading text="Genres" />
        <div className={styles.genDet}>
          {!isMobile && (
            <div className={styles.desktopImages}>
              {[
                { img: gen1, title: "AI Summit" },
                { img: gen2, title: "Industry 4.0" },
                { img: gen3, title: "Fintech Summit" },
              ].map((item, index) => (
                <div key={index} className={styles.genCard}>
                  <motion.h3
                    initial={{ opacity: 0, y: 50, scale: 0.9 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.2,
                      ease: "easeOut",
                    }}
                    className={styles.genHeading}
                  >
                    {item.title}
                  </motion.h3>
                  <motion.img
                    src={item.img}
                    alt={item.title}
                    initial={{ opacity: 0, y: 50, scale: 0.9 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.2,
                      ease: "easeOut",
                    }}
                    className={styles.genImg}
                  />
                </div>
              ))}
            </div>
          )}

          {isMobile && <MobileCarousel images={[gen1, gen2, gen3]} />}
        </div>

        <AnimatedHeading text="Perks & Benefits" />
        <Perks />

        <div className={styles.register2}>
          <h1 onClick={handleRegisterClick} style={{ cursor: "pointer" }}>
            {isRegistered ? "PAY NOW" : "REGISTER NOW"}
          </h1>
        </div>

        <AnimatedHeading text="Speakers" />
        <div className={styles.cardsContainer}>
          {botsData.map((bot) => (
            <div className={styles.card} key={bot.id}>
              <img src={frame} className={styles.frame} alt="frame" />
              <div className={styles.botWrapper}>
                <img src={bot.image} className={styles.bot} alt={bot.name} />
              </div>
              <div className={styles.rectangleWrapper}>
                <img src={Rectangle} className={styles.rectangle} alt="rect" />
                <span className={styles.botName}>{bot.name}</span>
              </div>
              <div className={styles.description}>{bot.description}</div>
            </div>
          ))}
        </div>

        <div className={styles.contact}>
          <span>
            Vassu Sharma
            <br />
            <a href="tel:+918306628479">+91 8306628479</a>vassu@techfest.org
          </span>
          <span>
            Devam Jasani
            <br />
            <a href="tel:+918469218000">+91 8469218000</a>devam@techfest.org
          </span>
        </div>
      </div>
    </>
  );
};

const MMC = styled.img`
  position: fixed;
  z-index: 1;
  width: 350px;
  top: 160px;
  left: 150px;

  @media (max-width: 1024px) {
    width: 200px;
    left: 120px;
  }

  @media (max-width: 480px) {
    width: 200px;
    left: 20px;
  }
`;

export default Summit;
