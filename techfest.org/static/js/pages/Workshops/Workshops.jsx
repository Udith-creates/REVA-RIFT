import React, { useState, useEffect } from "react";
import styles from "./Workshops.module.css";
import Grid from "./components/Grid";
import Perks from "./components/Perks";
import axios from "axios";
import { UserAuth } from "./../../context/AuthContext";
import ComboGrid from "./combos/ComboGrid";

import bgImage from "./assets/bgImage.png";
import AnimatedHeading from "../../components/AnimatedHeading/AnimatedHeading";
import WorkshopTimer from "./components/WorkshopTimer";
import mmc from "./../Home/assets/mmc.png";

const Workshops = () => {
    const [combos, setCombos] = useState([]);
    const [cards, setcards] = useState([]);
    const { user } = UserAuth();
    const google_id = user?.email;

    useEffect(() => {
        const fetchCombos = async () => {
            try {
                const response = await axios.get(
                    "https://techfest.org/api/workshops/combos/",
                    {
                        headers: { "X-Email": google_id },
                    }
                );
                setCombos(response.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchCombos();
    }, [google_id]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get(
                    "https://techfest.org/api/workshop/",
                    {
                        headers: { "X-Email": google_id },
                    }
                );
                setcards(response.data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchData();
    }, [google_id]);

    // Separate into available and sold out
    const availableWorkshops = cards.filter((card) => !card.closed);
    const soldOutWorkshops = cards.filter((card) => card.closed);

    // Sort available by workshop_id (highest first)
    const sortedAvailable = [...availableWorkshops].sort(
        (a, b) => b.workshop_id - a.workshop_id
    );

    // Top 3 = Hot Selling
    const hotSelling = sortedAvailable.slice(0, 3);

    // Categorization map
    const categories = {
        "AI & Data": [
            "Artificial Intelligence",
            "Machine Learning",
            "Data science",
            "Prompt Engineering",
            "LLMs using Python",
        ],
        "Finance & Business": [
            "Business analytics",
            "Stock market fundamentals",
            "Blockchain & Cryptocurrency",
            "Personal Finance & Risk Management",
            "Algorithmic Trading",
        ],
        "Development & Software": [
            "UI UX Design",
            "Game Development",
            "Android Development",
            "Web Development",
            "AutoCAD",
        ],
        "Security & Hacking": ["Cybersecurity", "Ethical Hacking"],
        "Technology & Innovation": [
            "Electric vehicles",
            "Cloud Computing",
            "Digital Marketing",
            "Quadcopter",
            "IoT using Arduino and RaspberryPi",
            "Robotics",
            "MATLAB Programming",
        ],
    };

    // Group workshops by categories
    const categorized = {};
    Object.entries(categories).forEach(([category, names]) => {
        categorized[category] = sortedAvailable.filter((card) =>
            names.includes(card.name)
        );
    });

    return (
        <>
            {/* Background */}
            <div className={styles.workshopBg}>
                {/* <img src={bgImage} className={styles.bgImage} alt="" /> */}
                {/* <WorkshopTimer className={styles.timer} /> */}
                <h1 className={styles.heading}>Workshops</h1>
                <img src={mmc} className={styles.mmc} alt="" />
                {/* <div className={styles.scrollArrows}>
          <span></span>
          <span></span>
          <span></span>
        </div> */}
            </div>

            <div className={styles.workshopsContainer}>
                {/* Hot Selling Section */}
                {/* {hotSelling.length > 0 && (
          <>
            <AnimatedHeading text="Hot Selling" />
            <Grid cards={hotSelling} />
          </>
        )} */}
                <Perks />

                {/* combos------------------------------------------------ */}
                {/* {combos.length > 0 && (
          <>
            <AnimatedHeading text="Workshop Combos" />
            <ComboGrid combos={combos} />
          </>
        )} */}
                {/* combos------------------------------------------------ */}

                {/* Categorized Sections */}
                {Object.entries(categorized).map(
                    ([category, workshops]) =>
                        workshops.length > 0 && (
                            <div key={category}>
                                <AnimatedHeading text={category} />
                                <Grid cards={workshops} />
                            </div>
                        )
                )}

                {/* Sold Out Section */}
                {soldOutWorkshops.length > 0 && (
                    <>
                        <AnimatedHeading text="Sold Out" />d
                        <Grid cards={soldOutWorkshops} />
                    </>
                )}

                {/* Contact */}
                <div className={styles.contact}>
                    <span>
                        Devam Jasani
                        <br />
                        <a href="tel:+918469218000">+91 8469218000</a>
                        devam@techfest.org
                    </span>
                    <span>
                        Ayush Jha
                        <br />
                        <a href="tel:+918766938741">+91 8766938741</a>
                        ayush@techfest.org
                    </span>
                </div>
            </div>
        </>
    );
};

export default Workshops;
