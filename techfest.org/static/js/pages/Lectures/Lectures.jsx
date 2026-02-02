import React, { useEffect, useState } from "react";
import styles from "./Lectures.module.css";
import bgImage from "./assets/lectureBg.webp";
import leftProjector from "./../Exhibitions/assets/leftProjector.png";
import rightProjector from "./../Exhibitions/assets/rightProjector.png";
import LectureMap from "./components/LectureMap.jsx";

import OurReach from "./components/OurReach.jsx";
import AnimatedHeading from "../../components/AnimatedHeading/AnimatedHeading";

import murthy from "./assets/lectures/murthy.png";
import justice from "./assets/lectures/justice.png";
import nitin from "./assets/lectures/nitin.png";
import isro from "./assets/lectures/isro.png";
import space from "./assets/lectures/space.png";
import defense from "./assets/lectures/defense.png";
import anil from "./assets/lectures/anil.jpg";
import pm from "./assets/lectures/pm.png";
import prof from "./assets/lectures/prof.png";
import motor from "./assets/lectures/motor.png";

const day1 = [
    {
        id: 1,
        image: nitin,
        name: "Shri Nitin Gadkari Ji",
        description: "Hon'ble Minister of Road Transport and Highways of India",
        date: "10AM",
        isInaugural: true,
    },
    {
        id: 2,
        image: murthy,
        name: "N. R. Narayana Murthy",
        description: "Founder, Infosys and Catamaran Ventures",
        date: "11:30AM",
    },
    {
        id: 3,
        image: pm,
        name: "Dr. Baburam Bhattarai",
        description: "36th Prime Minister of Nepal",
        date: "1PM",
    },
    {
        id: 4,
        image: anil,
        name: (
            <>
                General Anil Chauhan
                <br />
                PVSM UYSM AVSM SM VSM
            </>
        ),
        description: <>Chief of Defence Staff</>,
        date: "3:30PM",
    },
];

const day2 = [
    {
        id: 1,
        image: justice,
        name: "Dr. Justice DY Chandrachud",
        description: "50th Chief Justice of India",
        date: "11:15AM",
    },
    {
        id: 2,
        image: motor,
        name: "Motor Sports Panel",
        description: (
            <>
                Nihirika Ghorapade
                <br />
                Sarthak Chavan
                <br />
                Shriya Lohia
                <br />
                Akshay Gupta
            </>
        ),
        date: "12:45PM",
    },
    {
        id: 3,
        image: defense,
        name: "Defense Symposium",
        description: (
            <>
                General Manoj Pande
                <br />
                Admiral R. Hari Kumar
                <br />
                Air Chief Marshal Vivek Ram Chaudhari
            </>
        ),
        date: "2:30PM",
    },
];

const day3 = [
    {
        id: 1,
        image: isro,
        name: "Dr. V. Narayanan",
        description: "Chairman of ISRO",
        date: "10:30AM",
    },
    {
        id: 2,
        image: prof,
        name: "Academician, Professor Igor V. Belokonov",
        description:
            "Inter-University Department of Space Research, Samara University, Russia",
        date: "12:45PM",
    },
    {
        id: 3,
        image: space,
        name: "Space Symposium",
        description: (
            <>
                Indian Astronauts, Gaganyatris
                <br />
                Group Captain Shubhanshu Shukla
                <br />
                Group Captain Prasanth Nair
                <br />
                Group Captain Angad Pratap
            </>
        ),
        date: "2:30PM",
    },
];

const Exhibitions = () => {
    const [offsetY, setOffsetY] = useState(0);

    useEffect(() => {
        const handleScroll = () => setOffsetY(window.scrollY);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const renderCards = (data) => (
        <div className={styles.cardsContainer}>
            {data.map((bot) => (
                <div className={styles.cardContainer} key={bot.id}>
                    {bot.isInaugural && (
                        <div className={styles.inauguralTag}>
                            INAUGURAL KEYNOTE ADDRESS
                        </div>
                    )}

                    <div className={styles.cardInner}>
                        <div className={styles.cardFront}>
                            <div className={styles.botWrapper}>
                                <img
                                    src={bot.image}
                                    className={styles.bot}
                                    alt={bot.name}
                                />
                            </div>

                            <div className={styles.rectangleWrapper}>
                                <p className={styles.botName}>{bot.name}</p>
                            </div>
                            <p className={styles.dates}>{bot.date}</p>
                        </div>

                        <div className={styles.cardBack}>
                            <div className={styles.descriptionBack}>
                                <p>{bot.description}</p>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );

    return (
        <div className={styles.exhiWrapper}>
            <div className={styles.parallaxBg}>
                <img src={bgImage} alt="Background" />
            </div>

            <div className={styles.exhiContainer}>
                <h1
                    className={styles.heading}
                    style={{
                        opacity: offsetY < 200 ? 1 - offsetY / 200 : 0,
                        transform: `translateY(${
                            offsetY < 200 ? offsetY * 0.2 : 40
                        }px)`,
                    }}
                >
                    LECTURES
                </h1>

                <AnimatedHeading text="day-1 (22nd December)" />
                {renderCards(day1)}

                <AnimatedHeading text="day-2 (23rd December)" />
                {renderCards(day2)}

                <AnimatedHeading text="day-3 (24th December)" />
                {renderCards(day3)}

                <h1 className={styles.subHeading}>TOP HIGHLIGHTS</h1>
                <div className={styles.mapContainer}>
                    <div className={styles.projector}>
                        <img src={leftProjector} alt="left" />
                        <img src={rightProjector} alt="right" />
                    </div>
                    <div className={styles.map}>
                        <LectureMap />
                    </div>
                </div>

                <h1 className={styles.subHeading}>OUR REACH</h1>
                <OurReach />

                <div className={styles.contact}>
                    <span>
                        Mayank Mudgal
                        <br />
                        <a href="tel:+919711405417">+91 9711405417</a>
                        mayankmudgal.techfest@gmail.com
                    </span>
                    <span>
                        Dhruvam Vaghasiya
                        <br />
                        <a href="tel:+919359243212">+91 9359243212</a>
                        dhruvam@techfest.org
                    </span>
                </div>
            </div>
        </div>
    );
};

export default Exhibitions;
