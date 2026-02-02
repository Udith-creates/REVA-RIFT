import React, { useState, useRef, useEffect } from "react";
import {
    motion,
    useScroll,
    useTransform,
    useAnimationControls,
    AnimatePresence,
} from "framer-motion";
import { styled } from "styled-components";

import styles from "./IFT.module.css";
import carIcon from "./assets/caricon.png";
import AnimatedHeading from "../../components/AnimatedHeading/AnimatedHeading";
import Cards from "./components/Cards";

import leftShutter from "./assets/leftShutter.svg";
import rightShutter from "./assets/rightShutter.svg";
import bgImage from "./assets/bgImage.png";
import landingCar from "./assets/landingCar2.png";
import Dirt from "./assets/dirt.png";
import driver1 from "./assets/pastDrivers/driver1.png";
import driver2 from "./assets/pastDrivers/driver2.png";
import driver3 from "./assets/pastDrivers/driver3.png";
import driver4 from "./assets/pastDrivers/driver4.png";
import mrcLogo from "./assets/mrcLogo.png";

import ButtonAnimation from "./components/ButtonAnimation";

const AboutUsCheckpoint = ({
    title,
    children,
    pathD,
    offsetDistancePercent,
    scrollYProgress,
    visibleRange,
}) => {
    // visibleRange = [start, end] (e.g., [0.2, 0.4])
    const fadeInStart = visibleRange[0] - 0.05;
    const fadeInEnd = visibleRange[0];
    const fadeOutStart = visibleRange[1];
    const fadeOutEnd = visibleRange[1] + 0.05;

    const opacity = useTransform(
        scrollYProgress,
        [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd],
        [0, 1, 1, 0]
    );
    const pointerEvents = useTransform(
        scrollYProgress,
        [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd],
        ["none", "auto", "auto", "none"]
    );

    const x = useTransform(
        scrollYProgress,
        [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd],
        [200, 0, 0, -200]
    );

    const blur = useTransform(
        scrollYProgress,
        [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd],
        ["blur(2px)", "blur(10)px)", "blur(10)px)", "blur(8px)"]
    );

    return (
        <motion.div
            className={styles.checkpointMotionWrapper}
            style={{
                opacity: opacity,
                x: x,
                backdropFilter: blur,
                pointerEvents: pointerEvents,
            }}
        >
            {/* This is the "frame" */}
            <div className={`${styles.checkpointContainer} ${styles.aboutUs}`}>
                <AnimatedHeading text={title} />
                <div className={styles.aboutUsCont}>
                    <iframe
                        className={styles.videoPlayer}
                        width="560"
                        height="315"
                        src="https://www.youtube.com/embed/9PSkHe2sDm4?si=gSzMWPWgoMaS1bl9"
                        title="YouTube video player"
                        frameborder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerpolicy="strict-origin-when-cross-origin"
                        allowfullscreen
                    ></iframe>

                    <div className={styles.cont}>
                        <div className={styles.wrapper}>
                            <div className={styles.rightPanel}>
                                <div className={`${styles.customBoxWrapper}`}>
                                    {/* <div className={styles.bgLeft}></div>
                        <div className={styles.bgRight}></div> */}
                                    <img
                                        src={leftShutter}
                                        className={styles.leftShutter}
                                        alt=""
                                    />
                                    <img
                                        src={rightShutter}
                                        className={styles.rightShutter}
                                        alt=""
                                    />
                                    <div className={styles.customBox}>
                                        <div className={styles.content}>
                                            Started a decade back as Full
                                            Throttle, a national level RC nitro
                                            buggy racing event. In 2018, took
                                            off to the international level with
                                            grand success. Brace yourself as
                                            raging nitro buggies battle to
                                            dominate the full throttle circuit
                                            in India’s largest RC nitro buggy
                                            racing event at IIT Bombay during
                                            Techfest.
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const ResourcesCheckpoint = ({
    ref,
    title,
    children,
    pathD,
    offsetDistancePercent,
    scrollYProgress,
    visibleRange,
}) => {
    const fadeInStart = visibleRange[0] - 0.05;
    const fadeInEnd = visibleRange[0];
    const fadeOutStart = visibleRange[1];
    const fadeOutEnd = visibleRange[1] + 0.05;

    const pointerEvents = useTransform(
        scrollYProgress,
        [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd],
        ["none", "auto", "auto", "none"]
    );

    const opacity = useTransform(
        scrollYProgress,
        [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd],
        [0, 1, 1, 0]
    );

    const x = useTransform(
        scrollYProgress,
        [
            fadeInStart - 0.06,
            fadeInStart,
            fadeInEnd,
            fadeOutStart,
            fadeOutEnd,
            fadeOutEnd + 0.06,
        ],
        [400, 200, 0, 0, -200, -400]
    );

    const blur = useTransform(
        scrollYProgress,
        [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd],
        ["blur(8px)", "blur(12px)", "blur(12px)", "blur(2px)"]
    );

    return (
        <motion.div
            ref={ref}
            className={styles.checkpointMotionWrapper}
            style={{
                opacity: opacity,
                x: x,
                backdropFilter: blur,
                pointerEvents: pointerEvents,
            }}
        >
            {/* This is the "frame" */}
            <div
                className={`${styles.checkpointContainer} ${styles.resources}`}
            >
                <AnimatedHeading text={title} />

                {/* Add this new wrapper div */}
                <div className={styles.resourcesContentWrapper}>
                    <Cards />
                </div>
            </div>
        </motion.div>
    );
};

const PastDriversCheckpoint = ({
    title,
    children,
    pathD,
    offsetDistancePercent,
    scrollYProgress,
    visibleRange,
    isMobileView,
}) => {
    // visibleRange = [start, end]
    const fadeInStart = visibleRange[0] - 0.05;
    const fadeInEnd = visibleRange[0];
    const fadeOutStart = visibleRange[1];
    const fadeOutEnd = visibleRange[1] + 0.05;

    const pastDrivers = [
        {
            id: 1,
            name: "RAYAN MEDJOUBI",
            country: "FRANCE",
            rank: "World rank 38",
            url: driver1,
        },
        {
            id: 2,
            name: "ROBERT BATLLE SANCHEZ",
            country: "FRANCE",
            rank: "World rank 9",
            url: driver2,
        },
        {
            id: 3,
            name: "MORITZ LAUTENBACH",
            country: "GERMANY",
            rank: "",
            url: driver3,
        },
        {
            id: 4,
            name: "PATRIK JUNIOR AUVINET",
            country: "FRANCE",
            rank: "FORMER FRENCH CHAMPION IN 1:6 CATEGORY",
            url: driver4,
        },
    ];
    const [currentIndex, setCurrentIndex] = useState(0);

    const pointerEvents = useTransform(
        scrollYProgress,
        [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd],
        ["none", "auto", "auto", "none"]
    );

    const opacity = useTransform(
        scrollYProgress,
        [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd],
        [0, 1, 1, 0]
    );

    const x = useTransform(
        scrollYProgress,
        [
            fadeInStart - 0.06,
            fadeInStart,
            fadeInEnd,
            fadeOutStart,
            fadeOutEnd,
            fadeOutEnd + 0.06,
        ],
        [400, 200, 0, 0, -200, -400]
    );

    const blur = useTransform(
        scrollYProgress,
        [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd],
        ["blur(0px)", "blur(10)px)", "blur(10)px)", "blur(2px)"]
    );

    const getOffset = (index) => {
        const N = pastDrivers.length;
        let diff = index - currentIndex;

        if (Math.abs(diff) > N / 2) {
            if (diff > 0) {
                diff -= N;
            } else {
                diff += N;
            }
        }
        return diff;
    };

    const goToPrevious = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? pastDrivers.length - 1 : prevIndex - 1
        );
    };

    const goToNext = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === pastDrivers.length - 1 ? 0 : prevIndex + 1
        );
    };

    return (
        <motion.div
            className={styles.checkpointMotionWrapper}
            style={{
                opacity: opacity,
                x: x,
                backdropFilter: blur,
                pointerEvents: pointerEvents,
            }}
        >
            <div
                className={`${styles.checkpointContainer} ${styles.pastDrivers}`}
            >
                <AnimatedHeading text={title} />
                <CarouselWrapper>
                    <CarouselContainer>
                        {pastDrivers.map((image, index) => {
                            const offset = getOffset(index);
                            const isCenter = offset === 0;
                            const isAdjacent = Math.abs(offset) === 1;

                            const translateXValue = isMobileView ? 35 : 75;

                            const style = {
                                transform: `translateX(${
                                    offset * translateXValue
                                }%) scale(${isCenter ? 1 : 0.75})`,
                                opacity: isCenter ? 1 : isAdjacent ? 0.4 : 0,
                                zIndex: pastDrivers.length - Math.abs(offset),
                                transition:
                                    "transform 0.5s ease, opacity 0.5s ease, z-index 0.5s ease",
                            };

                            return (
                                <CarouselCard key={image.id} style={style}>
                                    <CardImage
                                        src={image.url}
                                        alt={`carousel-item-${image.id}`}
                                    />
                                    <CardText>
                                        <h1>{image.name}</h1>
                                        <h1>{image.country}</h1>
                                        <h1>{image.rank}</h1>
                                    </CardText>
                                </CarouselCard>
                            );
                        })}

                        <NavButton
                            direction="left"
                            onClick={goToPrevious}
                            aria-label="Previous image"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M15 19l-7-7 7-7"
                                />
                            </svg>
                        </NavButton>
                        <NavButton
                            direction="right"
                            onClick={goToNext}
                            aria-label="Next image"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 5l7 7-7 7"
                                />
                            </svg>
                        </NavButton>
                    </CarouselContainer>
                </CarouselWrapper>
            </div>
        </motion.div>
    );
};

const PartnersCheckpoint = ({
    title,
    children,
    pathD,
    offsetDistancePercent,
    scrollYProgress,
    visibleRange,
}) => {
    const fadeInStart = visibleRange[0] - 0.1;
    const fadeInEnd = visibleRange[0];
    const fadeOutStart = visibleRange[1];
    const fadeOutEnd = visibleRange[1] + 0.1;

    const pointerEvents = useTransform(
        scrollYProgress,
        [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd],
        ["none", "auto", "auto", "none"]
    );

    const opacity = useTransform(
        scrollYProgress,
        [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd],
        [0, 1, 1, 0]
    );

    const x = useTransform(
        scrollYProgress,
        [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd],
        [400, 0, 0, -400]
    );

    const blur = useTransform(
        scrollYProgress,
        [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd],
        ["blur(8px)", "blur(12px)", "blur(12px)", "blur(2px)"]
    );

    return (
        <motion.div
            className={styles.checkpointMotionWrapper}
            style={{
                opacity: opacity,
                x: x,
                backdropFilter: blur,
                pointerEvents: pointerEvents,
            }}
        >
            <div className={`${styles.checkpointContainer} ${styles.partners}`}>
                <AnimatedHeading text={title} />
                <div>
                    <a href="https://mrchobbies.in/" target="_blank">
                        <img
                            src={mrcLogo}
                            alt="MRC logo"
                            className={styles.mrcLogo}
                        />
                    </a>
                </div>
                <div className={styles.contactsContainer}>
                    <div className={styles.contact}>
                        <span>
                            Ganesh Chandan
                            <br />
                            <a href="tel:+917385241409">+91 7385241409</a>
                            ganesh@techfest.org
                        </span>
                        <span>
                            Vaibhav Avhad
                            <br />
                            <a href="tel:+919373189754">+91 9373189754</a>
                            vaibhav@techfest.org
                        </span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const ScheduleModal = ({ isOpen, onClose }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className={styles.modalOverlay}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                >
                    <motion.div
                        className={styles.glassModal}
                        initial={{ scale: 0.8, opacity: 0, y: 50 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.8, opacity: 0, y: 50 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className={styles.modalHeader}>
                            <h1>Schedule</h1>
                            <button
                                className={styles.closeBtn}
                                onClick={onClose}
                            >
                                &times;
                            </button>
                        </div>
                        <div className={styles.tableContainer}>
                            <table className={styles.scheduleTable}>
                                <tr>
                                    <td>Day</td>
                                    <td>Date</td>
                                    {/* <td>Time</td> */}
                                    <td>Activity</td>
                                    {/* <td>Remarks</td> */}
                                </tr>
                                <tbody>
                                    {/* Day -2 */}
                                    {/* <tr>
                                        <td>Day -2</td>
                                        <td>19th Dec 2025</td>
                                        <td>-</td>
                                        <td>Ground levelling & setup</td>
                                        <td>-</td>
                                    </tr> */}
                                    {/* Day -1 */}
                                    {/* <tr>
                                        <td>Day -1</td>
                                        <td>20th Dec 2025</td>
                                        <td>-</td>
                                        <td>Ground levelling & setup</td>
                                        <td>-</td>
                                    </tr> */}
                                    {/* Day 0 */}
                                    <tr>
                                        <td>Day 0</td>
                                        <td>21st Dec 2025</td>
                                        {/* <td>-</td> */}
                                        <td>Practice for everyone</td>
                                    </tr>

                                    {/* Day 1 */}
                                    <tr>
                                        <td rowSpan="4">Day 1</td>
                                        <td rowSpan="4">22nd Dec 2025</td>
                                        {/* <td>9:00 AM – 1:00 PM</td> */}
                                        <td>1:12 Electric Qualifiers</td>
                                    </tr>
                                    <tr>
                                        {/* <td>1:00 PM – 2:00 PM</td> */}
                                        <td>Break</td>
                                    </tr>
                                    <tr>
                                        {/* <td>2:00 PM – 4:00 PM</td> */}
                                        <td>Electric 1:8 Qualifiers</td>
                                    </tr>
                                    <tr>
                                        {/* <td>4:00 PM – 6:00 PM</td> */}
                                        <td>1:12 Electric Semifinals</td>
                                    </tr>

                                    {/* Day 2 */}
                                    <tr>
                                        <td rowSpan="5">Day 2</td>
                                        <td rowSpan="5">23rd Dec 2025</td>
                                        {/* <td>9:00 AM – 1:00 PM</td> */}
                                        <td>1:8 Nitro Qualifiers</td>
                                    </tr>
                                    <tr>
                                        {/* <td>1:00 PM – 2:00 PM</td> */}
                                        <td>Break</td>
                                    </tr>
                                    <tr>
                                        {/* <td>2:00 PM – 3:00 PM</td> */}
                                        <td>1:8 Electric Semifinals</td>
                                    </tr>
                                    <tr>
                                        {/* <td>3:00 PM – 6:00 PM</td> */}
                                        <td>1:8 Nitro Finals</td>
                                    </tr>
                                    <tr>
                                        {/* <td>6:00 PM onwards</td> */}
                                        <td>Awards</td>
                                    </tr>

                                    {/* Day 3 */}
                                    <tr>
                                        <td rowSpan="2">Day 3</td>
                                        <td rowSpan="2">24th Dec 2025</td>
                                        {/* <td>10:00 AM – 12:00 PM</td> */}
                                        <td>1:12 Electric Finals</td>
                                    </tr>
                                    <tr>
                                        {/* <td>12:00 PM onwards</td> */}
                                        <td>1:8 Electric Finals</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

const IFT = () => {
    const carControls = useAnimationControls();
    // const backgroundControls = useAnimationControls();
    const [isMobileView, setIsMobileView] = useState(window.innerWidth <= 768);
    const [isLandingAnimationActive, setIsLandingAnimationActive] =
        useState(true);

    const [isScheduleOpen, setIsScheduleOpen] = useState(false);

    const resourcesRef = useRef(null);

    useEffect(() => {
        const handleResize = () => {
            setIsMobileView(window.innerWidth <= 768);
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    const scrollToResources = () => {
        if (resourcesRef.current) {
            const yOffset = window.innerHeight * 3.2;
            const y =
                resourcesRef.current.getBoundingClientRect().top +
                window.scrollY +
                yOffset;

            window.scrollTo({ top: y, behavior: "smooth" });
        }
    };

    useEffect(() => {
        const duration = 0.7;
        const xPos = ["-120vw", "-65vw", "-10vw", "0"];
        const yPos = ["80vh", "40vh", "-30vh", "0"];
        const zPos = ["-10vw", "-5vw", "0"];
        const delay = 0.2;
        const timeframesPos = [0, 0.42, 0.84, 1];
        const timeframesScale = [0, 0.7, 1];

        const sequence = async () => {
            setIsLandingAnimationActive(true);

            await carControls.start({
                // x: ['-200vw', '-15vw', '5vw'],
                // y: ['200vh', '-35vh', '0vh'],
                // scale: [6, 1.1, 0.8],

                // transition: {
                //     x: {
                //         ease: 'linear',
                //         duration: 6,
                //         times: [0, 0.8, 1],

                //     },
                //     y: {
                //         ease: ["easeOut", "easeIn"],
                //         duration: 6,
                //         times: [0, 0.8, 1],

                //     },
                //     scale: {
                //         ease: ["easeOut", "easeIn"],
                //         duration: 6,
                //         times: [0, 0.8, 1],
                //     }
                // }

                x: xPos, // Horizontal motion
                y: yPos, // Vertical motion
                z: zPos, // Depth motion
                scaleX: [2, 0.9, 0.8],
                scaleY: [2, 1.1, 0.8],
                transition: {
                    // Easing for x and y (which have 3 keyframes)
                    x: {
                        duration: duration,
                        ease: "linear", // X moves at a constant speed
                        times: timeframesPos,
                        delay: delay,
                    },
                    y: {
                        duration: duration,
                        ease: ["easeOut", "easeInOut", "easeIn"], // Eases up, then eases down
                        times: timeframesPos,
                        delay: delay,
                    },
                    z: {
                        duration: duration,
                        ease: "linear",
                        times: timeframesPos,
                        delay: delay,
                    },

                    // Easing for scale (which have 4 keyframes)
                    scaleX: {
                        duration: duration,
                        ease: "easeInOut",
                        times: timeframesScale,
                        delay: delay,
                    },
                    scaleY: {
                        duration: duration,
                        ease: "easeInOut",
                        times: timeframesScale,
                        delay: delay,
                    },
                },
            });

            // await carControls.start({
            //     x: '-100vw',
            //     y: '200vh',
            //     scaleY: 6,
            //     scaleX: 6,
            //     transition: {
            //         delay: 0.2,
            //         duration: 0.01,
            //         ease: 'easeOut'
            //     }
            // });

            // await carControls.start({
            //     x: '0vw',
            //     y: '-35vh',
            //     scaleY: 1.1,
            //     scaleX: 0.9,
            //     transition: {
            //         duration: 0.5,
            //         ease: 'easeOut'
            //     }
            // });

            // await carControls.start({
            //     x: '4vw',
            //     y: '0vh',
            //     // Settle back to the ground
            //     scaleY: 0.8,
            //     scaleX: 0.8,
            //     transition: {
            //         type: 'spring',
            //         damping: 24,

            //         stiffness: 180,

            //         // ease: 'easeIn',

            //         duration: 0.4
            //     }
            // });
            setIsLandingAnimationActive(false);
        };

        sequence();
    }, [carControls]);

    useEffect(() => {
        // Lock scroll if animation is active
        if (isLandingAnimationActive) {
            document.body.style.overflow = "hidden";
        } else {
            // Unlock scroll once animation is done
            document.body.style.overflow = "auto";
        }

        // Cleanup function: restore scroll if component unmounts
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [isLandingAnimationActive]);

    const scrollContainerRef = useRef(null);

    const landingSectionRef = useRef(null);

    const { scrollYProgress: landingScrollYProgress } = useScroll({
        target: landingSectionRef,
        offset: ["start start", "end start"],
    });

    const { scrollYProgress } = useScroll({
        target: scrollContainerRef,
        offset: ["start start", "end end"],
    });

    const landingCarScale = useTransform(
        landingScrollYProgress,
        [0.1, 0.8],
        [0.8, 0.3]
    );
    const landingCarOpacity = useTransform(
        landingScrollYProgress,
        [0.1, 0.8],
        [1, 0.66]
    );
    const yCaar = !isMobileView ? ["0vh", "75px"] : ["0vh", "20px"];

    const landingCarY = useTransform(landingScrollYProgress, [0.1, 0.8], yCaar);

    const landingCarX = useTransform(
        landingScrollYProgress,
        [0.1, 0.8],
        ["0vw", "6vw"]
    );

    // const pathD =
    //     'M 100 50 C 300 200 500 50 700 250 C 900 450 1100 150 1300 300 C 1500 400 1700 100 1900 350 C 2100 450 2300 150 2500 300';

    // const pathD =
    //     'M 100 50 C 300 200 500 50 700 250 C 900 450 1100 150 1300 300 C 1500 400 1700 100 1900 350 C 2100 450 2300 150 2500 300 C 2700 400 2900 100 3100 250 C 3300 350 3500 50 3700 200'

    const pathD =
        "M 100 50 C 300 338.50 500 -95.30 700 252.70 C 900 584.60 1100 61.70 1300 283.40 C 1500 522.69 1700 -22.75 1900 404.66 C 2100 605.62 2300 39.81 2500 295.48 C 2700 488.29 2900 -2.48 3100 318.58 C 3300 410.78 3500 -117.82 3700 215.56";

    //     const pathD =
    //   'M 1500 100 C 1450 200 1550 400 1500 500 C 1400 700 1100 850 1000 850 C 900 850 600 950 500 900 C 450 1000 450 1300 500 1400 C 550 1500 450 1600 500 1700 C 600 1850 900 1950 1000 1950 C 1200 1950 1450 2050 1500 2000'

    const offsetParam = !isMobileView ? ["6%", "95%"] : ["6%", "60%", "65%"];
    const offsetScrollParam = !isMobileView ? [0.05, 1] : [0.1, 0.9, 1];
    const offsetDistance = useTransform(
        scrollYProgress,
        offsetScrollParam,
        offsetParam
    );

    const trackX = useTransform(scrollYProgress, [0, 1], ["-3%", "-56%"]); // Adjusted from -70% for slightly less aggressive movement

    const dirtMotion = !isMobileView ? ["0vw", "120vw"] : ["0", "350vw"];
    const dirt2Motion = !isMobileView ? ["0vw", "-120vw"] : ["0", "-350vw"];

    const dirtX = useTransform(scrollYProgress, [0, 0.15], dirtMotion);

    const dirtScale = useTransform(scrollYProgress, [0, 0.15], [1, 4]);
    const dirtOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0.1]);

    const dirt2X = useTransform(scrollYProgress, [0, 0.15], dirt2Motion);

    return (
        <AppContainer>
            <ScheduleModal
                isOpen={isScheduleOpen}
                onClose={() => setIsScheduleOpen(false)}
            />
            <div className={styles.landingSection} ref={landingSectionRef}>
                <TitleText>
                    INTERNATIONAL
                    <br />
                    FULL-THROTTLE
                </TitleText>
                <ButtonAnimation
                    text="REGISTER NOW"
                    onClick={scrollToResources}
                />
                <button
                    className={styles.scheduleTriggerBtn}
                    onClick={() => setIsScheduleOpen(true)}
                >
                    Schedule
                </button>
                <motion.img src={bgImage} className={styles.landingBg} />
                <motion.img
                    src={landingCar}
                    className={styles.landingCar}
                    style={{
                        scale: landingCarScale,
                        opacity: landingCarOpacity,
                        y: landingCarY,
                        x: landingCarX,
                    }}
                />
            </div>

            <div className={styles.parallaxContainer}>
                <div
                    ref={scrollContainerRef}
                    className={styles.scrollContainer}
                >
                    <div className={styles.stickyContainer}>
                        {/* Motion container for the whole track + car setup */}
                        <motion.div
                            className={styles.trackMotionContainer}
                            style={{ x: trackX }}
                        >
                            <motion.img
                                src={Dirt}
                                className={styles.dirt}
                                style={{
                                    x: dirtX,
                                    scale: dirtScale,
                                    opacity: dirtOpacity,
                                }}
                            />
                            <motion.img
                                src={Dirt}
                                className={styles.dirt2}
                                style={{
                                    scale: dirtScale,
                                    opacity: dirtOpacity,
                                    x: dirt2X,
                                    rotate: 180,
                                }}
                            />
                            {/* The SVG element containing the track and car */}
                            <svg
                                width="3800"
                                height="500"
                                viewBox="0 0 3800 500"
                                className={styles.track}
                            >
                                <path
                                    d={pathD}
                                    stroke="#382920"
                                    strokeWidth="90"
                                    fill="none"
                                />
                                <path
                                    d={pathD}
                                    stroke="#f7f7ffff"
                                    strokeWidth="4"
                                    fill="none"
                                    strokeDasharray="18 18"
                                    strokeLinecap="round"
                                />
                            </svg>

                            <AboutUsCheckpoint
                                title="About Us"
                                pathD={pathD}
                                offsetDistancePercent="25%"
                                scrollYProgress={scrollYProgress}
                                visibleRange={[0.2, 0.3]}
                            ></AboutUsCheckpoint>

                            <ResourcesCheckpoint
                                ref={resourcesRef}
                                title="categories"
                                pathD={pathD}
                                scrollYProgress={scrollYProgress}
                                visibleRange={[0.4, 0.6]}
                            ></ResourcesCheckpoint>

                            <PastDriversCheckpoint
                                title="Past Drivers"
                                pathD={pathD}
                                scrollYProgress={scrollYProgress}
                                visibleRange={[0.7, 0.8]}
                                isMobileView={isMobileView}
                            ></PastDriversCheckpoint>

                            <PartnersCheckpoint
                                title="In association with"
                                pathD={pathD}
                                scrollYProgress={scrollYProgress}
                                visibleRange={[0.97, 1]}
                            ></PartnersCheckpoint>

                            {/* 2. The Car */}
                            <motion.div
                                className={styles.carContainer}
                                style={{
                                    width: "60px",
                                    height: "107px",
                                    offsetPath: `path("${pathD}")`,
                                    offsetDistance: offsetDistance,
                                    offsetRotate: "auto",
                                    transform: "rotate(270deg)",
                                    top: "100px",
                                }}
                            >
                                <CarIcon src={carIcon} alt="car" />
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </AppContainer>
    );
};

const AppContainer = styled.div``;

const TitleText = styled.h1`
    margin: 0;
    position: absolute;
    z-index: 100;
    color: white;
    top: 50vh;
    left: 8vw;
    font-size: 62px;
    text-shadow: 0 0 10px #fffffffe;

    @media (max-width: 1024px) {
        left: 12vw;
        font-size: 40px;
    }

    @media (max-width: 480px) {
        top: 20vh;
        font-size: 20px;
    }
`;

const CarIcon = styled.img`
    width: 100%;
    height: 100%;
`;

const CarouselWrapper = styled.div`
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 2rem;
`;

const CarouselContainer = styled.div`
    position: relative;
    width: 100%;
    height: 450px;
    display: flex;
    align-items: center;
    justify-content: center;

    @media (max-width: 768px) {
        height: 300px;
    }
`;

const CarouselCard = styled.div`
    position: absolute;
    width: 30%;
    height: 100%;
    border-radius: 16px;
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2), 0 6px 6px rgba(0, 0, 0, 0.25);
    overflow: hidden;

    @media (max-width: 1024px) and (min-width: 786px) {
        height: 70%;
        top: 0;
    }

    @media (max-width: 768px) {
        width: 75%;
    }
`;

const CardImage = styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
`;

const CardText = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0;
    align-items: center;
    position: absolute;
    bottom: 0;
    width: 100%;
    height: 200px;
    margin: 0;
    background-image: linear-gradient(
        to top,
        rgba(29, 22, 2, 1),
        rgba(255, 0, 0, 0)
    );

    h1 {
        margin: 4px;
        translate: 0 7rem;
        font-size: 18px;

        @media (max-width: 1024px) {
            font-size: 15px;
            translate: 0 7rem;
        }

        @media (max-width: 480px) {
            font-size: 12px;
            translate: 0 8rem;
        }
    }
`;

const NavButton = styled.button`
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    z-index: 30;
    padding: 0.75rem;
    border-radius: 50%;
    background-color: rgba(0, 0, 0, 0.4);
    backdrop-filter: blur(4px);
    color: white;
    border: none;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
        background-color: rgba(0, 0, 0, 0.6);
    }

    svg {
        width: 1.5rem;
        height: 1.5rem;
    }

    ${({ direction }) =>
        direction === "left"
            ? `
    left: 1rem;
    @media (min-width: 1024px) {
      transform: translateX(350%);
      left: -3rem;
    }
  `
            : `
    right: 1rem;
    @media (min-width: 1024px) {
      transform: translateX(-350%);
      right: -3rem;
    }
  `}

    @media (max-width: 1024px) and (min-width: 786px) {
        translate: 0 -5rem;
    }
`;

export default IFT;
