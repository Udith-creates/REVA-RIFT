import React, { useState, useRef, useEffect } from 'react'
import { motion, useScroll, useTransform, useAnimationControls } from 'framer-motion'
import { styled } from 'styled-components'
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import { UserAuth } from "./../../context/AuthContext.js";
import { useNavigate } from 'react-router-dom';

import styles from './IDRL.module.css'
import AnimatedHeading from '../../components/AnimatedHeading/AnimatedHeading'

import leftShutter from './assets/leftShutter.svg'
import rightShutter from './assets/rightShutter.svg'
import bgImage from './assets/bgImage.png'
import drone_blue from './assets/drone_blue.svg'
import drone_red from './assets/drone_red.svg'
import droneLight from './assets/light.png'
import mainDrone from './assets/mainDrone.png'
import { faqData } from "./components/faqData";

import ButtonAnimation from './components/ButtonAnimation'

import driver1 from './assets/drivers/driver1.png'
import driver3 from './assets/drivers/driver3.png'
import airbusLogo from './assets/airbusLogo.png'
import droneFrame from './assets/droneFrame.png'
import elecsFrame from './assets/elecsFrame.png'
import motorsFrame from './assets/motorsFrame.png'
import battsFrame from './assets/battsFrame.png'
import propsFrame from './assets/propsFrame.png'


const mainDroneVariant = {
    hidden: {
        y: "100vh"
    },
    visible: {
        y: ["100vh", "-5vh", "0"],
        transition: {
            duration: 1.4,
            ease: ["easeOut", "easeInOut"]
        }
    }
}

const lightFlickerVariant = {
    hidden: {
        opacity: 0,
        y: -8,
    },
    appear: {
        opacity: 0.7,
        y: 0,

        transition: {
            duration: 1,
            ease: "easeIn",
        }
    },
    flicker: {

        opacity: [0.7, 0.7, 0.7, 0, 0.7, 0.7, 0.2, 0.7, 0, 0.7],

        transition: {
            duration: 3,
            ease: "linear",
            repeat: Infinity,
            times: [0, 0.1, 0.2, 0.25, 0.3, 0.6, 0.7, 0.8, 0.85, 1],
        }
    }
}

const IDRL = () => {
    const [data, setData] = useState([]);
    const [isLanding, setIsLanding] = useState(false);
    const [openIndex, setOpenIndex] = useState(null);
    const [instructionsPopup, setInstructionsPopup] = useState(false)
    const { googleSignIn, user } = UserAuth();


    const canvasRef = useRef(null);
    const scrollRef = useRef(0);
    const drone1Ref = useRef(null);
    const drone2Ref = useRef(null);

    const navigate = useNavigate();

    const [isMobileView, setIsMobileView] = useState(window.innerWidth <= 480)

    useEffect(() => {
        const handleResize = () => {
            setIsMobileView(window.innerWidth <= 480);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        if (instructionsPopup) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        // Cleanup function to reset scroll when component unmounts
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [instructionsPopup]);

    const openInstructions = () => {
        setInstructionsPopup(true);
    }

    const closeInstructions = () => {
        setInstructionsPopup(false);
    }

    const handleRegisterClick = () => {
        navigate('register');
    };

    const handleGoogleSignIn = async () => {
        try {
            await googleSignIn();
        } catch (error) {
            console.log(error);
        }
    };

    const google_id = user?.email;

    const mainDroneControls = useAnimationControls();
    const lightControls = useAnimationControls();

    useEffect(() => {
        const sequence = async () => {
            setIsLanding(true);
            await mainDroneControls.start("visible");

            await lightControls.start("appear");

            setIsLanding(false);

            lightControls.start("flicker");
        };

        sequence();

    }, [mainDroneControls, lightControls]);

    useEffect(() => {
        if (isLanding) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }

        // Cleanup function: restore scroll if component unmounts
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [isLanding]);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const openTrackPage = () => {
        window.open('https://www.multigp.com/multigp-tracks/?trackId=115', '_blank')
    };

    const openRuleBook = () => {
        window.open('https://docs.google.com/document/d/1U4aL9TgKGdlz1y04VMlKoSLFip_msUySuRq6ZnWwh7k/edit?tab=t.0#heading=h.b1h29mvhgho2', '_blank')
    };

    const openPartner = () => {
        window.open('https://www.airbus.com/en', '_blank')
    };


    /* Scroll assets */

    const config = !isMobileView ? {
        trailLength: 50,
        spiralRadius: 450,
        spiralSpeed: 0.001,
        verticalSpeed: 1.5,
        lineWidth: 5,
        glowSize: 15,
        imageSize: 40,
        colors: {
            left: '#00f2ff', // Cyan
            right: '#ff0055' // Magenta
        }
    } : {
        trailLength: 50,
        spiralRadius: 120,
        spiralSpeed: 0.001,
        verticalSpeed: 1.5,
        lineWidth: 5,
        glowSize: 15,
        imageSize: 40,
        colors: {
            left: '#00f2ff', // Cyan
            right: '#ff0055' // Magenta
        }
    };

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationFrameId;

        let trail1 = [];
        let trail2 = [];
        let maxScroll = 0;

        const handleResize = () => {
            const dpr = window.devicePixelRatio || 1;
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            ctx.scale(dpr, dpr);
            canvas.style.width = `${window.innerWidth}px`;
            canvas.style.height = `${window.innerHeight}px`;

            maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        };

        const handleScroll = () => {
            scrollRef.current = window.scrollY;
        };

        window.addEventListener('resize', handleResize);
        window.addEventListener('scroll', handleScroll);
        handleResize();

        const render = () => {
            const width = window.innerWidth;
            const height = window.innerHeight;
            const centerX = width / 2;
            const scrollY = scrollRef.current;

            ctx.clearRect(0, 0, width, height);

            const scrollFraction = maxScroll > 0 ? Math.min(Math.max(scrollY / maxScroll, 0), 1) - 0.2 : 0;
            const yPos = (height * 0.2) + (scrollFraction * (height * 0.8));

            const angle = scrollY * config.spiralSpeed;

            const x1 = centerX + Math.cos(angle) * config.spiralRadius;
            const y1 = yPos;

            const x2 = centerX + Math.cos(angle + Math.PI) * config.spiralRadius;
            const y2 = yPos;

            trail1.push({ x: x1, y: y1 + 40 });
            trail2.push({ x: x2, y: y2 + 40 });

            if (trail1.length > config.trailLength) trail1.shift();
            if (trail2.length > config.trailLength) trail2.shift();

            const drawTrail = (points, color) => {
                if (points.length < 2) return;

                ctx.beginPath();
                ctx.moveTo(points[0].x, points[0].y);

                for (let i = 1; i < points.length; i++) {
                    ctx.lineTo(points[i].x, points[i].y);
                }

                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';
                ctx.lineWidth = config.lineWidth;
                ctx.strokeStyle = color;

                ctx.shadowBlur = config.glowSize;
                ctx.shadowColor = color;

                ctx.stroke();
                ctx.shadowBlur = 0;
            };

            drawTrail(trail1, config.colors.left);
            drawTrail(trail2, config.colors.right);

            // 5. Update DOM Image Positions (No drawImage)
            // We update the transform property directly for high performance
            if (drone1Ref.current) {
                drone1Ref.current.style.transform = `translate(${x1 - config.imageSize / 2}px, ${y1 - config.imageSize / 2}px)`;
            }

            if (drone2Ref.current) {
                drone2Ref.current.style.transform = `translate(${x2 - config.imageSize / 2}px, ${y2 - config.imageSize / 2}px)`;
            }

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('scroll', handleScroll);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);


    return (
        <AppContainer>
            <>
                <canvas
                    ref={canvasRef}
                    className={styles.bgCanvas}
                />
                <img
                    ref={drone1Ref}
                    src={drone_blue}
                    alt="drone 1"
                    className={styles.droneImg}
                    style={{ color: config.colors.left }}
                />

                <img
                    ref={drone2Ref}
                    src={drone_red}
                    alt="drpne 2"
                    className={styles.droneImg}
                    style={{ color: config.colors.right }}
                />
            </>



            <div className={styles.landingSection}>
                <motion.div className={styles.drone}
                    initial="hidden"
                    animate={mainDroneControls}
                    variants={mainDroneVariant}
                >
                    <motion.img
                        src={droneLight}
                        alt="drone light"
                        className={styles.droneLight}
                        initial="hidden"
                        animate={lightControls}
                        variants={lightFlickerVariant}
                    />
                    <motion.img src={mainDrone} alt='main drone' className={styles.mainDrone} />
                </motion.div>
                <TitleText>INTERNATIONAL<br />DRONE-RACING<br />LEAGUE</TitleText>
                {user === null ? (
                    <ButtonAnimation text='REGISTER NOW' onClick={() => handleGoogleSignIn()} />

                ) : data.is_registered ? (
                    <ButtonAnimation text='registered' />
                ) : data.closed ? (
                    <div className={styles.closed}>Closed</div>
                ) : (
                    <ButtonAnimation text='REGISTER NOW' onClick={handleRegisterClick} />

                )}
                <button className={styles.equipmentsBtn} onClick={() => { window.open("https://forms.gle/34MxwDpCkujoGYgc6", "_blank") }}><h1>EQUIPMENTS FORM</h1></button>

                <motion.img src={bgImage} className={styles.landingBg} />
            </div>

            <AnimatedHeading text='about us' />
            <div className={styles.aboutus}>
                <div className={styles.cont}>

                    <div className={styles.wrapper}>
                        <div className={styles.rightPanel}>
                            <div
                                className={`${styles.customBoxWrapper}`}
                            >
                                {/* <div className={styles.bgLeft}></div>
                                        <div className={styles.bgRight}></div> */}
                                <img src={leftShutter} className={styles.leftShutter} alt="" />
                                <img src={rightShutter} className={styles.rightShutter} alt="" />
                                <div className={styles.customBox}>
                                    <div className={styles.content}>
                                        The International FPV Drone Racing League is back at Techfest, IIT Bombay!
                                        Prepare to witness one of the most thrilling aerial racing spectacles as high-speed FPV drones blaze through a demanding, precision-crafted track.<br />
                                        <br />
                                        Design and build your own FPV drone to go head-to-head with top pilots from around the world.
                                        Feel the adrenaline surge as you race through custom-designed courses at lightning speed!
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
            <button className={styles.instructionsBtn} onClick={() => { window.open("https://chat.whatsapp.com/KOXZVLFQYMm8GOK6QKeF9u", "_blank") }}><h1>WHATSAPP GROUP</h1></button>

            <button className={styles.instructionsBtn} onClick={openInstructions}><h1>Instructions to get ready for race</h1></button>


            <div className={styles.specsSection}>
                <AnimatedHeading text='specifications' />
                <div className={styles.specs}>
                    <div className={`${styles.specsBox} ${styles.frame}`}>
                        <h1 style={{ color: "white", margin: 0 }}>frame</h1>
                        <img src={droneFrame} alt='drone frame' />
                        <div>
                            Any 5 inch frame, weighing minimum 500 grams AUW<br />
                            Addressable LEDs required
                        </div>
                    </div>
                    <div className={`${styles.specsBox} ${styles.elecs}`}>
                        <h1 style={{ color: "white", margin: 0 }}>electronics</h1>
                        <img src={elecsFrame} alt='electronics' />
                        <div>
                            Any esc with D-shot and RPM limit enabled.<br />
                            Any betaflight flight controller.<br />
                            Any HDZERO or analog VTX/camera.<br />
                            Any control link.<br />
                            Betaflight pro spec firmware. Limit 18000* RPM.
                        </div>
                    </div>
                    <div className={`${styles.specsBox} ${styles.motors}`}>
                        <h1 style={{ color: "white", margin: 0 }}>motors</h1>
                        <img src={motorsFrame} alt='drone frame' />
                        <div>
                            Any motor with a stator volume the same as 2207 motor or 2306 motor
                        </div>
                    </div>
                    <div className={`${styles.specsBox} ${styles.batts}`}>
                        <h1 style={{ color: "white", margin: 0 }}>batteries</h1>
                        <img src={battsFrame} alt='drone frame' />
                        <div>
                            Any 6S 1400MAH capacity or less battery
                        </div>
                    </div>
                    <div className={`${styles.specsBox} ${styles.props}`}>
                        <h1 style={{ color: "white", margin: 0 }}>propellers</h1>
                        <img src={propsFrame} alt='drone frame' />
                        <div>
                            Gemfan hurricane V2 51466 prop, will be available for purchase at venue
                        </div>
                    </div>
                </div>
            </div>

            <button className={styles.trackBtn} onClick={openRuleBook}><h1>Rule book</h1></button>
            <button className={styles.trackBtn} onClick={openTrackPage}><h1>Track</h1></button>

            {instructionsPopup && (
                <div className={styles.popupOverlay}>
                    <div className={styles.rulesPopup}>
                        <button onClick={closeInstructions} className={styles.popupCloseBtn}>X</button>
                        <div className={styles.rulesTextSec}>
                            <h1 style={{ color: 'white' }}>Instructions</h1>
                            <ul className={styles.rulesText}>
                                <li>Step1: Make sure you know how to fly an FPV drone.</li>
                                <li>Step2: Make sure you have a drone that meets the specifications for the Spec Race. Refer to the "Specifications" section on this page.</li>
                                <li>Step3: Join the <a href='https://www.multigp.com/races/view/?race=30945' target='_blank'>race</a> on MultiGP.com</li>
                                <li>Step4: Go Through the FAQs on this page. If your query is not answered already, ask in the <a href='https://chat.whatsapp.com/KOXZVLFQYMm8GOK6QKeF9u' target='_blank'>Whatsapp Group</a></li>
                                <li>
                                    Step5: Pilot Equipment Verification Process
                                    <ul>
                                        <li>
                                            Fill out the equipment details in the form provided on the Techfest website.
                                        </li>
                                        <li>After submitting the form, notify the group admins by tagging them in the official WhatsApp group only.
                                        </li>
                                        <li>Wait 1–2 days for verification.
                                        </li>
                                        <li>Check the “Pilot’s Equipment” section in the Google Sheet linked in the WhatsApp group description.
                                        </li>
                                        <li>If your setup is approved, your name will appear green.
                                        </li>
                                        <li>If it is not approved, your name will appear red.
                                        </li>
                                    </ul>
                                </li>
                                <li>Step6: Familiarize yourself with the <a href='https://docs.google.com/document/d/1U4aL9TgKGdlz1y04VMlKoSLFip_msUySuRq6ZnWwh7k/edit?tab=t.0#heading=h.b1h29mvhgho2' target='_blank'>race format</a>. (Double elimnation brackets section 7.9.2 in rule book)</li>
                                <li>Step7: Read the <a href='https://docs.google.com/document/d/1U4aL9TgKGdlz1y04VMlKoSLFip_msUySuRq6ZnWwh7k/edit?tab=t.0#heading=h.b1h29mvhgho2' target='_blank'>Rule Book's</a> sections 3, 4, 5, 6 for safety instructions and pilot guidelines.</li>
                                <li>Step8: Read the Schedule tab for the event itinerary.</li>
                                <li>Step9: Make sure youre VTX is at 25mW.</li>
                                <li>Step10: Practice the track on Velocidrone.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            )}

            <div className={styles.pastDrivers}>
                <AnimatedHeading text='past drivers' />

                <div className={styles.pastDriversContainer}>
                    <div className={`${styles.driverFrame} ${styles.driver1}`}>
                        <img src={driver1} alt='driver 1' />
                        <h1>Killian Rousseau</h1>
                    </div>
                    <div className={`${styles.driverFrame} ${styles.driver3}`}>
                        <img src={driver3} alt='driver 3' />
                        <h1>Leon Schubert</h1>
                    </div>
                </div>
            </div>

            <div className={styles.faqsSection}>
                <AnimatedHeading text='faqs' />
                <div className={styles.faqs}>
                    {faqData.map((faq, index) => (
                        <div
                            key={index}
                            className={`${styles.faqItem} ${openIndex === index ? styles.open : ""
                                }`}
                        >
                            <div className={styles.faqTitle} onClick={() => toggleFAQ(index)}>
                                {faq.title}
                                <span className={styles.icon}>
                                    {openIndex === index ? <FiChevronUp /> : <FiChevronDown />}
                                </span>
                            </div>
                            <div
                                className={styles.faqContent}
                                style={{ maxHeight: openIndex === index ? "500px" : "0px" }}
                            >
                                <div className={styles.faqInner}>{faq.content}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className={styles.partners}>
                <AnimatedHeading text='in association with' />
                <div className={styles.partnersLogo} onClick={openPartner}>
                    <img src={airbusLogo} />
                </div>
            </div>

            <div className={styles.contactsContainer}>
                <div className={styles.contact}>
                    <span>
                        Jaya Meena
                        <br />
                        <a href="tel:+919004619906">+91 9004619906</a>
                        jaya@techfest.org
                    </span>
                    <span>
                        Devam Jasani
                        <br />
                        <a href="tel:+918469218000">+91 8469218000</a>
                        devam@techfest.org
                    </span>
                </div>
            </div>
        </AppContainer >
    )
}


const AppContainer = styled.div`
    text-align: center;
    background-color: #0F0620;
`;

const TitleText = styled.h1`
    margin: 0;
    position: absolute;
    z-index: 100;
    color: white;
    top: 50vh;
    font-size: 50px;
    text-shadow: 0 0 10px #fffffffe;

    @media (max-width: 1024px) {
        font-size: 30px;
    }

    @media (max-width: 480px) {
        top: 20vh;
        font-size: 15px;
    }
`;

export default IDRL;