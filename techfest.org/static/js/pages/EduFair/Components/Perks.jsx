import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import styles from "./Perks.module.css";
const perksData = [
    {
        title: "Why Attend?",
        content: (
            <ul>
                <li>Meet national & international universities directly.</li>
                <li>Get details about courses, careers, and scholarships.</li>
                <li>Explore study abroad options and future career paths.</li>
                <li>
                    Clear your doubts through one-on-one interaction with experts.
                </li>
            </ul>
        ),
    },
    {
        title: "KEY HIGHLIGHTS",
        content: (
            <ul>
                <li>INFORMATION ON SCHOLARSHIP $ FUNDING OPTIONS.</li>
                <li>WORKSHOPS $ SEMINARS ON CAREER PLANNING.</li>
                <li>ON-THE-SPOT GUIDANCE FOR ADMISSIONS.</li>
                <li>CONSELING SESSIONS WITH EXPERTS.</li>
                <li>UNIVERSITY STALLS $ EXHIBITS.</li>

            </ul>
        ),
    },

    {
        title: "Who Can Attend?",
        content: (
            <ul>
                <li>School Students (11-12)</li>
                <li>UG and PG Students</li>
                <li>Parents & Guardians</li>
                <li>Teachers & Counselors</li>
            </ul>
        ),
    },
];

const cardVariants = (index) => {
    const isLeft = index === 0;
    const isRight = index === 2;

    return {
        hidden: { opacity: 0, y: 200, x: 0, scale: 0.5 },
        visible: {
            opacity: 1,
            y: 0,
            x: isLeft ? -80 : isRight ? 80 : 0,
            scale: 1,
            rotate: 0,
            transition: {
                type: "spring",
                stiffness: 120,
                damping: 15,
                delay: index * 0.2,
            },
        },
    };
};

const Perks = () => {
    const [openIndex, setOpenIndex] = useState(null);
    const [isMobile, setIsMobile] = useState(false);

    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 700);
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const handleInteraction = (index) => {
        if (isMobile) {
            setOpenIndex(openIndex === index ? null : index);
        } else {
            setOpenIndex(index);
        }
    };

    return (
        <div
            ref={ref}
            className={`${styles.container} ${isMobile ? styles.mobile : ""}`}
        >
            {perksData.map((perk, index) => {
                const CardWrapper = isMobile ? "div" : motion.div; // disable motion on mobile

                return (
                    <CardWrapper
                        key={index}
                        className={`${styles.card} ${openIndex === index ? styles.open : ""}`}
                        onMouseEnter={() => !isMobile && handleInteraction(index)}
                        onMouseLeave={() => !isMobile && setOpenIndex(null)}
                        onClick={() => isMobile && handleInteraction(index)}
                        {...(!isMobile && {
                            variants: cardVariants(index),
                            initial: "hidden",
                            animate: inView ? "visible" : "hidden",
                        })}
                        {...(isMobile && {
                            initial: false,
                            animate: {}, // prevents entrance animation but keeps expand animation
                        })}
                    >
                        <h3 className={styles.title}>{perk.title}</h3>

                        <AnimatePresence>
                            {openIndex === index && (
                                <motion.div
                                    className={styles.contentWrapper}
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.4, ease: "easeInOut" }}
                                >
                                    <p className={styles.content}>{perk.content}</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </CardWrapper>
                );
            })}
        </div>
    );
};

export default Perks;
