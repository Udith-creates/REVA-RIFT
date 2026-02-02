import React, { useRef, useState } from "react";
import {
    motion,
    useScroll,
    useTransform,
    useMotionValueEvent,
    AnimatePresence,
} from "framer-motion";

import mj5 from "./assets/mj5edit.png";
import gendai from "./assets/gendai.png";
import loststories from "./assets/loststories.png";
import lostbg from "./assets/lostbg.png";

import styles from "./Technoholix.module.css";

const globalStyles = `
  body {
    margin: 0;
    padding: 0;
    background-color: #0d0d0d;
    color: white;
    overflow-x: hidden;
  }
`;

const GALLERY_ITEMS = [
    {
        bg: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1920&q=80",
        img: mj5,
        text: "Arius",
    },
    {
        bg: "https://images.unsplash.com/photo-1500674425944-24652433d314?auto=format&fit=crop&w=1920&q=80",
        img: gendai,
        text: "Gendai",
    },
    {
        bg: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1920&q=80",
        img: mj5,
        text: "MJ5",
    },
    {
        bg: lostbg,
        img: loststories,
        text: "Lost Stories",
    },
];

const TRANSITION_CONFIG = { duration: 0.8, ease: [0.76, 0, 0.24, 1] };

const IntroSection = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });
    const opacity = useTransform(
        scrollYProgress,
        [0, 0.2, 0.8, 1],
        [0.1, 1, 1, 0]
    );
    const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1.1]);

    return (
        <div ref={ref} className={styles.introContainer}>
            <div className={styles.introSticky}>
                <motion.h1
                    style={{ opacity, scale }}
                    className={styles.introText}
                >
                    Technoholix presents
                </motion.h1>
            </div>
        </div>
    );
};

const ZoomSection = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });
    const scale = useTransform(scrollYProgress, [0.1, 0.5], [0.5, 1.2]);
    const opacity = useTransform(scrollYProgress, [0.85, 0.95], [1, 0]);

    return (
        <div ref={ref} className={styles.zoomContainer}>
            <div className={styles.zoomSticky}>
                <motion.video
                    src=""
                    autoPlay
                    muted
                    loop
                    playsInline
                    className={styles.zoomVideo}
                    style={{ scale, opacity }}
                />
            </div>
        </div>
    );
};

const GallerySection = () => {
    const ref = useRef(null);
    const [[page, direction], setPage] = useState([0, 0]);

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end end"],
    });

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        const length = GALLERY_ITEMS.length;
        const newIndex = Math.floor(latest * length);
        const safeIndex = Math.min(Math.max(newIndex, 0), length - 1);
        if (safeIndex !== page) {
            setPage([safeIndex, safeIndex > page ? 1 : -1]);
        }
    });

    const activeItem = GALLERY_ITEMS[page];

    return (
        <div ref={ref} className={styles.galleryContainer}>
            <div className={styles.gallerySticky}>
                {/* 1. Background Carousel */}
                <div className={styles.bgWrapper}>
                    <AnimatePresence
                        initial={false}
                        custom={direction}
                        mode="popLayout"
                    >
                        <motion.div
                            key={page}
                            custom={direction}
                            initial={{ y: direction > 0 ? "100%" : "-100%" }}
                            animate={{ y: 0 }}
                            exit={{ y: direction > 0 ? "-100%" : "100%" }}
                            transition={TRANSITION_CONFIG}
                            className={styles.galleryBackground}
                            style={{ backgroundImage: `url(${activeItem.bg})` }}
                        />
                    </AnimatePresence>
                </div>

                <div className={styles.galleryContent}>
                    {/* 2. Center Image Shrink/Expand */}
                    <div className={styles.mediaWrapper}>
                        <AnimatePresence mode="popLayout">
                            <motion.img
                                key={page}
                                src={activeItem.img}
                                className={styles.centerImage}
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0, opacity: 0 }}
                                transition={TRANSITION_CONFIG}
                            />
                        </AnimatePresence>
                    </div>

                    {/* 3. Text Wipe-In */}
                    <div className={styles.textWrapper}>
                        <AnimatePresence mode="popLayout" custom={direction}>
                            <motion.div
                                key={page}
                                custom={direction}
                                initial={{
                                    clipPath:
                                        direction > 0
                                            ? "inset(100% 0% 0% 0%)"
                                            : "inset(0% 0% 100% 0%)",
                                    zIndex: 2,
                                }}
                                animate={{
                                    clipPath: "inset(0% 0% 0% 0%)",
                                    zIndex: 2,
                                }}
                                exit={{ opacity: 0, zIndex: 1 }}
                                transition={TRANSITION_CONFIG}
                                className={styles.galleryText}
                            >
                                {activeItem.text}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default function Technoholix() {
    return (
        <>
            <style>{globalStyles}</style>
            <div className="App">
                <IntroSection />
                <ZoomSection />
                <GallerySection />
                <div className={styles.fullScreen} style={{ height: "50vh" }}>
                    <h3>End of Experience</h3>
                </div>
            </div>
        </>
    );
}
