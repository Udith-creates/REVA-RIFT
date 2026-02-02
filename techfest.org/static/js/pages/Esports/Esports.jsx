import React, { useState, useEffect } from "react";
import styled from "styled-components";

import axios from "axios";

import { useNavigate } from "react-router-dom";
import styles from "./Esports.module.css";

import leftShutter from "./assets/leftShutter.svg";
import rightShutter from "./assets/rightShutter.svg";

import { UserAuth } from "../../context/AuthContext";

import bgmi from "./assets/bgmi.png";
import valo from "./assets/valo.png";
import ff from "./assets/ff.png";
import fifa from "./assets/fifa.png";
import tekken from "./assets/tekken.png";
import f1 from "./assets/f1.png";

const Esports = () => {
    const [isMobileView, setIsMobileView] = useState(window.innerWidth <= 768);
    const [showModal, setShowModal] = useState(false);
    const { googleSignIn, user } = UserAuth();
    const navigate = useNavigate();
    const email = user?.email;

    useEffect(() => {
        const handleResize = () => {
            setIsMobileView(window.innerWidth <= 768);
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const handleRegister = async () => {
        if (!user) {
            try {
                await googleSignIn();
                setShowModal(true);
            } catch (err) {
                console.log("Google Sign-In Error:", err);
            }
        } else {
            setShowModal(true);
        }
    };

    return (
        <AppContainer>
            <HeroContainer>
                <h1 style={{ color: "white" }}>
                    ESPORTS
                    <br />
                    <br /> PRIZE POOL: 1,00,000 INR
                </h1>
                <button
                    className={styles.registerButton}
                    onClick={() =>
                        window.open(
                            "https://docs.google.com/forms/d/e/1FAIpQLSd0ss5c9mwFmJZvi95oaNYsVTRFQFNdIWvF91Zm98ojxZynig/viewform?usp=sharing&ouid=110075395407355180480",
                            "_blank"
                        )
                    }
                >
                    <h1>register</h1>
                </button>
                <BackgroundOverlay src="" />
            </HeroContainer>
            <div className={styles.wrapper}>
                <div className={styles.rightPanel}>
                    <div className={`${styles.customBoxWrapper}`}>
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
                                MetaNova Esports, in collaboration with IIT
                                Bombay Techfest, presents National College Arena
                                – Season 1, a national-level collegiate esports
                                tournament featuring India’s top student gamers.
                                <br />
                                The tournament includes BGMI, Free Fire,
                                Valorant, Tekken 8, EA Sports FC, and F1 (PvP
                                Racing), spanning mobile, PC, and console
                                esports titles.
                                <br />
                                The competition will begin with online
                                qualifiers, culminating in a LAN Finale at IIT
                                Bombay Techfest from 22nd to 24th December 2025.
                                <br />
                                Registrations are free and open to all college
                                students, providing a fair and competitive
                                platform for emerging esports talent.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className={styles.redirectors}>
                <div className={styles.bgmi}>
                    <h1 style={{ color: "white" }}>BGMI</h1>
                    <p>
                        A competitive multiplayer battle royale game where teams
                        fight to survive on a shrinking battlefield, requiring
                        strategy, coordination, and combat skills.
                    </p>
                </div>
                <div className={styles.ff}>
                    <h1 style={{ color: "white" }}>FREE FIRE</h1>
                    <p>
                        A fast-paced battle royale game emphasizing quick
                        reflexes, aggressive gameplay, and tactical
                        decision-making.
                    </p>
                </div>
            </div>
            <div className={styles.redirectors}>
                <div className={styles.valo}>
                    <h1 style={{ color: "white" }}>VALORANT</h1>
                    <p>
                        A tactical first-person shooter where teams compete
                        using unique agents and abilities, combining precise
                        gunplay with strategic teamwork.
                    </p>
                </div>
                <div className={styles.tekken}>
                    <h1 style={{ color: "white" }}>TEKKEN 8</h1>
                    <p>
                        A high-intensity fighting game featuring one-on-one
                        competitive battles, advanced combos, and character
                        mastery.
                    </p>
                </div>
            </div>
            <div className={styles.redirectors}>
                <div className={styles.fifa}>
                    <h1 style={{ color: "white" }}>EA SPORTS FC</h1>
                    <p>
                        A football simulation game requiring tactical awareness,
                        quick decision-making, and mechanical skill in
                        competitive matchups.
                    </p>
                </div>
                <div className={styles.fone}>
                    <h1 style={{ color: "white" }}>F1 (PvP RACING)</h1>
                    <p>
                        A competitive racing simulation where players race
                        head-to-head on official Formula 1 circuits, testing
                        precision, control, and racing strategy.
                    </p>
                </div>
            </div>

            <div className={styles.contactsContainer}>
                <div className={styles.contact}>
                    <span>
                        Anand Shinde
                        <br />
                        <a href="tel:+917447590599">+91 7447590599</a>
                        anand@techfest.org
                    </span>
                </div>
            </div>
        </AppContainer>
    );
};

const AppContainer = styled.div`
    text-align: center;
    background: #100620;
    overflow-x: hidden;
    z-index: -1;
`;

const HeroContainer = styled.div`
    position: relative;
    width: 100vw;
    height: auto;
    min-height: 40vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 50px;
    margin-top: 5rem;

    @media (max-width: 1024px) {
        height: auto;
        min-height: 45vh;
    }

    @media (max-width: 480px) {
        height: auto;
        min-height: 50vh;
    }
`;

const ButtonContainer = styled.div`
    position: relative;
    width: 100%;
    gap: 1rem;
    height: 20vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    z-index: 100;

    @media (max-width: 1440px) {
    }

    @media (max-width: 768px) {
        h1 {
            font-size: 15px;
        }

        gap: 0.2rem;
        height: 10vh;
        min-height: 80px;
        translate: -1rem 10rem;
    }

    @media (max-width: 480px) {
        h1 {
            font-size: 15px;
        }

        gap: 0rem;
        height: 10vh;
        min-height: 80px;
        translate: -1rem 3rem;
    }

    button {
        display: flex;
        justify-content: center;
        align-items: center;

        z-index: 100;

        background-color: #020324be;
        backdrop-filter: blur(2px);
        filter: drop-shadow(0px 4px 20px #1f26871a);
        box-shadow: inset 0 0 16px 0 #ffffff26;
        border-radius: 24px;

        border: none;
        cursor: pointer;
        outline: none;
        padding: 0px 49px;

        h1 {
            position: relative;
            font-size: 30px;
            font-weight: 700;
            color: #fff;
        }

        &:hover {
            cursor: pointer;
        }

        @media (max-width: 768px) {
            h1 {
                font-size: 24px;
            }
        }

        @media (max-width: 480px) {
            h1 {
                font-size: 12px;
            }
        }

        @media (max-width: 768px) {
            padding: 0px 0px;
            border-radius: 12px;
            // clip-path: polygon(17.5px 0%, calc(100% - 15px) 0%, 100% 15px, 100% calc(100% - 15px), calc(100% - 15px) 100%, 15px 100%, 0% calc(100% - 15px), 0% 16.5px);
            width: 50%;
            height: auto;
        }

        @media (max-width: 480px) {
            width: 50px;
            // clip-path: polygon(17.5px 0%, calc(100% - 15px) 0%, 100% 15px, 100% calc(100% - 15px), calc(100% - 15px) 100%, 15px 100%, 0% calc(100% - 15px), 0% 16.5px);
            width: 40%;
            height: 50%;
        }
    }
`;

const BackgroundOverlay = styled.img`
    object-fit: cover;
    top: 0;
    left: 0;
    width: 100%;
    position: absolute;
    z-index: 0;

    @media (max-width: 768px) {
        height: 100%;
    }

    @media (max-width: 480px) {
        object-fit: fill;
    }
`;

const ComingSoonText = styled.h1`
    margin: 0;
    position: absolute;
    top: 200px;
    font-size: 5rem;
    color: #00ffe7;
    text-shadow: 0 0 10px #00ffe7, 0 0 20px #00ffe7, 0 0 40px #0ff;
    letter-spacing: 10px;
    animation: flicker 3s infinite;

    @keyframes flicker {
        0%,
        19%,
        21%,
        23%,
        25%,
        54%,
        56%,
        100% {
            opacity: 1;
        }
        20%,
        22%,
        24%,
        55% {
            opacity: 0;
        }
    }

    @media (max-width: 768px) {
        top: 90px;
        letter-spacing: 5px;
        font-size: 3.5rem;
    }

    @media (max-width: 480px) {
        top: 70px;
        font-size: 2rem;
    }
`;

export default Esports;
