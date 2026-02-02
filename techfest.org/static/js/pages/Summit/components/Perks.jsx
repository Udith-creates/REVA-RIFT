import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import styles from "./Perks.module.css";
const perksData = [
    {
        title: "Event Passes and Certificate",
        content:
"Being a summit atendee grants you certificate from IIT Bombay and free access to all Techfest events like Lectures, Exhibitions, Tech Connect, Auto Expo, ESports,etc including the games and fun activities. You will be given a Techfest band that serves as an entry pass to all events. You will also receive priority access to the night events, such as Technoholix (Int’l Artist performances), International Robowars, The Drone Light Show, Laser Show, etc.",},
    {
        title: "Lunch",
        content:
            "A lunch will be provided to all attendees of the International Summit.This is a fantastic opportunity to relax, enjoy a wide selection of cuisine, and interact with other corporates and attendees in a casual setting.", },
          
    {
        title: "Corporate networking and Refreshments",
        content:
            " The International Summit will feature interactive keynote sessions and insightful panel discussions. This setup provides an excellent environment for corporate networking, allowing you to directly engage and interact with leading professionals in your field. Refreshments will also be provided to all attendees throughout the event.",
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
