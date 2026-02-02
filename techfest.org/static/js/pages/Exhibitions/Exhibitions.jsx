import React, { useEffect, useState } from "react";
import styles from "./Exhibitions.module.css";
import bgImage from "./assets/newBgImage.png";
import leftProjector from "./assets/leftProjector1.png";
import rightProjector from "./assets/rightProjector1.png";
import ExhiMap from "./components/ExhiMap.jsx";

import AnimatedHeading from "../../components/AnimatedHeading/AnimatedHeading";
import ButtonAnimation from './components/ButtonAnimation.jsx';
import BusButton from './components/BusButton.jsx';

import frame from "./assets/frame.svg";
import Rectangle from "./assets/rectangle.svg";
import OurReach from "./components/OurReach.jsx";

// Example dummy bot images// Example dummy bot images
import bot1 from "./assets/exhibits/bot1.png";
import bot2 from "./assets/exhibits/bot2.png";
import bot3 from "./assets/exhibits/bot3.png"; // reuse for demo
import bot4 from "./assets/exhibits/bot4.png"; // reuse for demo
import bot5 from "./assets/exhibits/bot5.png"; // reuse for demo
import bot6 from "./assets/exhibits/bot6.png"; // reuse for demo
import bot7 from "./assets/exhibits/bot7.png"; // reuse for demo
import bot8 from "./assets/exhibits/bot8.png"; // reuse for demo
import bot9 from "./assets/exhibits/bot9.png"; // reuse for demo
import bot10 from "./assets/exhibits/bot10.png"; // reuse for demo
import bot11 from "./assets/exhibits/bot11.png"; // reuse for demo
import bot12 from "./assets/exhibits/bot12.png"; // reuse for demo
import bot13 from "./assets/exhibits/bot13.png"; // reuse for demo


const botsDataGHC = [
  {
    id: 1,
    image: bot1,
    name: "UNITREE g1",
    description: "Advanced humanoid robot for dynamic tasks and human interaction",
  },
  {
    id: 2,
    image: bot2,
    name: "DJRobotics",
    description: "Interactive humanoid DJ delivering music and e-performances",
  },
  {
    id: 3,
    image: bot3,
    name: "wehead",
    description: "Portable head device enabling irnmersive 3D telepresence expenence",
  },
  {
    id: 4,
    image: bot4,
    name: "iMediSync",
    description: "EEG-based device for brain health monitoring and diagnostic application",
  },
];


const botsDataIntl = [
  {
    id: 1,
    image: bot1,
    name: "UNITREE g1",
    description: "Advanced humanoid robot for dynamic tasks and human interaction",
  },
  {
    id: 2,
    image: bot2,
    name: "DJRobotics",
    description: "Interactive humanoid DJ delivering music and e-performances",
  },
  {
    id: 3,
    image: bot3,
    name: "wehead",
    description: "Portable head device enabling irnmersive 3D telepresence expenence",
  },
  {
    id: 4,
    image: bot4,
    name: "iMediSync",
    description: "EEG-based device for brain health monitoring and diagnostic application",
  },
];


const botsDataInd = [
  {
    id: 1,
    image: bot1,
    name: "UNITREE g1",
    description: "Advanced humanoid robot for dynamic tasks and human interaction",
  },
  {
    id: 2,
    image: bot2,
    name: "DJRobotics",
    description: "Interactive humanoid DJ delivering music and e-performances",
  },
  {
    id: 3,
    image: bot3,
    name: "wehead",
    description: "Portable head device enabling irnmersive 3D telepresence expenence",
  },
  {
    id: 4,
    image: bot4,
    name: "iMediSync",
    description: "EEG-based device for brain health monitoring and diagnostic application",
  },
];


const botsDataDefence = [
  {
    id: 1,
    image: bot1,
    name: "UNITREE g1",
    description: "Advanced humanoid robot for dynamic tasks and human interaction",
  },
  {
    id: 2,
    image: bot2,
    name: "DJRobotics",
    description: "Interactive humanoid DJ delivering music and e-performances",
  },
  {
    id: 3,
    image: bot3,
    name: "wehead",
    description: "Portable head device enabling irnmersive 3D telepresence expenence",
  },
  {
    id: 4,
    image: bot4,
    name: "iMediSync",
    description: "EEG-based device for brain health monitoring and diagnostic application",
  },
];


const botsDataPast = [
  {
    id: 1,
    image: bot1,
    name: "UNITREE g1",
    description: "Advanced humanoid robot for dynamic tasks and human interaction",
  },
  {
    id: 2,
    image: bot2,
    name: "DJRobotics",
    description: "Interactive humanoid DJ delivering music and e-performances",
  },
  {
    id: 3,
    image: bot3,
    name: "wehead",
    description: "Portable head device enabling irnmersive 3D telepresence expenence",
  },
  {
    id: 4,
    image: bot4,
    name: "iMediSync",
    description: "EEG-based device for brain health monitoring and diagnostic application",
  },
];

const Exhibitions = () => {
  const [offsetY, setOffsetY] = useState(0);

  const handleScroll = () => {
    setOffsetY(window.scrollY);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={styles.exhiWrapper}>
      <div className={styles.parallaxBg}>
        <img src={bgImage} alt="Background" />
      </div>

      <div className={styles.exhiContainer}>
        <div className={styles.hero}>
          <h1
            className={styles.heading}
            style={{
              opacity: offsetY < 200 ? 1 - offsetY / 200 : 0,
              transform: `translateY(${offsetY < 200 ? offsetY * 0.2 : 40}px)`,
            }}
          >
            EXHIBITIONS
          </h1>
        <ButtonAnimation text='register now' onRegClick={() => {window.open('https://forms.gle/BBxAnY9Lg6HFLQRJ6', '_blank')}}/>
    <p className={styles.busForm}>You can fill out this form about the school students and the number of buses </p>
        <BusButton text='fill form' onRegClick={() => {window.open('https://forms.gle/BBxAnY9Lg6HFLQRJ6', '_blank')}}/>
        <p className={styles.heroText}>
          Explore cutting edge technology and innovation: Register your School, College or Institute for Techfest Exhibitions now!<br />
          Exhibitions is free and open for everyone. Pre-registration is not required for Individuals.<br />
          This form is only for institute heads.<br />
          Exhibitions Timing: 9AM to 5PM
        </p>

        </div>
        
        <AnimatedHeading text='GLOBAL HUMANOID CONCLAVE' />
            <div className={styles.cardsContainer}>
          {botsDataGHC.map((bot) => (
            <div className={styles.card} key={bot.id}>
              <img src={frame} className={styles.frame} alt="frame" />

              <div className={styles.botWrapper}>
                <img src={bot.image} className={styles.bot} alt={bot.name} />
              </div>

              <div className={styles.rectangleWrapper}>
                <img src={Rectangle} className={styles.rectangle} alt="name" />
                <span className={styles.botName}>{bot.name}</span>
              </div>

              <div className={styles.description}>{bot.description}</div>
            </div>
          ))}
        </div>

        <p style={{width: "80vw", fontSize: '18px'}}>
          Witness a remarkable moment that redefined the future of technology 6+ humanoid
          robots sharing one stage in a breathtaking display of artificial intelligence and
          robotic innovation. This isn't just a showcase; it is a glimpse into tomorrow, where 
          cutting-edge engineering meets limitless possibility. Each humanoid represented years
          of groundbreaking research and technological evolution, coming together in one unprecedented 
          spectacle that left audiences in awe. This is the power of innovation at its finest, where dreams
          become reality and the impossible stands before you. Only at Techfest IIT Bombay—Asia's Largest Science
          and Technology Festival, where the future isn't just imagined, it's experienced.
        </p>

        <AnimatedHeading text='INTERNATIONAL EXHIBITORS' />

        <div className={styles.cardsContainer}>
          {botsDataIntl.map((bot) => (
            <div className={styles.card} key={bot.id}>
              <img src={frame} className={styles.frame} alt="frame" />

              <div className={styles.botWrapper}>
                <img src={bot.image} className={styles.bot} alt={bot.name} />
              </div>

              <div className={styles.rectangleWrapper}>
                <img src={Rectangle} className={styles.rectangle} alt="name" />
                <span className={styles.botName}>{bot.name}</span>
              </div>

              <div className={styles.description}>{bot.description}</div>
            </div>
          ))}
        </div>
        <AnimatedHeading text='INDIAN EXHIBITORS' />
        <div className={styles.cardsContainer}>
          {botsDataInd.map((bot) => (
            <div className={styles.card} key={bot.id}>
              <img src={frame} className={styles.frame} alt="frame" />

              <div className={styles.botWrapper}>
                <img src={bot.image} className={styles.bot} alt={bot.name} />
              </div>

              <div className={styles.rectangleWrapper}>
                <img src={Rectangle} className={styles.rectangle} alt="name" />
                <span className={styles.botName}>{bot.name}</span>
              </div>

              <div className={styles.description}>{bot.description}</div>
            </div>
          ))}
        </div>
        <AnimatedHeading text='DEFENCE EXPO' />
        <div className={styles.cardsContainer}>
          {botsDataDefence.map((bot) => (
            <div className={styles.card} key={bot.id}>
              <img src={frame} className={styles.frame} alt="frame" />

              <div className={styles.botWrapper}>
                <img src={bot.image} className={styles.bot} alt={bot.name} />
              </div>

              <div className={styles.rectangleWrapper}>
                <img src={Rectangle} className={styles.rectangle} alt="name" />
                <span className={styles.botName}>{bot.name}</span>
              </div>

              <div className={styles.description}>{bot.description}</div>
            </div>
          ))}
        </div>
        <AnimatedHeading text='PAST HIGHLIGHTS' />
        <div className={styles.cardsContainer}>
          {botsDataPast.map((bot) => (
            <div className={styles.card} key={bot.id}>
              <img src={frame} className={styles.frame} alt="frame" />

              <div className={styles.botWrapper}>
                <img src={bot.image} className={styles.bot} alt={bot.name} />
              </div>

              <div className={styles.rectangleWrapper}>
                <img src={Rectangle} className={styles.rectangle} alt="name" />
                <span className={styles.botName}>{bot.name}</span>
              </div>

              <div className={styles.description}>{bot.description}</div>
            </div>
          ))}
        </div>

        <AnimatedHeading text='TOP HIGHLIGHTS' />
        <div className={styles.mapContainer}>
          <div className={styles.projector}>
            <img className={styles.proj} src={leftProjector} alt="left" />
            <img className={styles.proj} src={rightProjector} alt="right" />
          </div>
          <div className={styles.map}>
            <ExhiMap />
          </div>
        </div>

        <AnimatedHeading text='OUR REACH' />
        <OurReach />

        {/* Contact */}
        <div className={styles.contact}>
          <span>
            Anurag Etarvi
            <br />
            <a href="tel:+918394066010">+91 8394066010</a>
            anurag@techfest.org
          </span>
          <span>
            Prajwal Talwalkar
            <br />
            <a href="tel:+919423115250">+91 9423115250</a>
            prajwal@techfest.org
          </span>
          <span>
            Ishaan Srivastava
            <br />
            <a href="tel:+919651827686">+91 9651827686</a>
            ishaansrivastava@techfest.org
          </span>
        </div>
      </div>
    </div>
  );
};

export default Exhibitions;
