import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { UserAuth } from "../../context/AuthContext";
import { motion } from "framer-motion";

import styles from "./Competitions.module.css";

import compiCard from "./assets/compiCard.svg";
import chotuLeft from "./assets/chotuLeft.png";
import chotuRight from "./assets/chotuRight.png";
import redCompiCard from "./assets/redCompiCard.svg";
import redChotuLeft from "./assets/redChotuLeft.png";
import redChotuRight from "./assets/redChotuRight.png";
import mmc from "./../Home/assets/mmc.png";
import compiBg from "./assets/compiBg.webp";
import truck from "./assets/truck.png";
import pulse from "./assets/pulse.png";

import AnimatedText from "../../components/AnimatedHeading/AnimatedHeading";
import ZonalMap from "./components/ZonalMap";

const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

// Card component with animation
const AnimatedCard = ({
  card,
  user,
  handleGoogleSignIn,
  RegisterSelector,
  ExploreSelection,
}) => {
  return (
    <motion.div
      className={styles.cardsContainer}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }} // animate when 20% is visible
    >
      <div className={styles.card}>
        {card.closed ? (
          <>
            <img src={redCompiCard} className={styles.compiCard} alt="card" />
            <img src={redChotuLeft} className={styles.chotuLeft} alt="card" />
            <img src={redChotuRight} className={styles.chotuRight} alt="card" />
          </>
        ) : (
          <>
            <img src={compiCard} className={styles.compiCard} alt="card" />
            <img src={chotuLeft} className={styles.chotuLeft} alt="card" />
            <img src={chotuRight} className={styles.chotuRight} alt="card" />
          </>
        )}

        <div className={styles.cardInfo}>
          <img
            src={`https://techfest.org${card.compiImg}`}
            alt={card.name}
            className={styles.image}
          />
          <div className={styles.overlay}>
            <p className={styles.overlayText}>{card.desc}</p>
          </div>
          <p className={styles.name}>{card.name}</p>
          {card.name.toLowerCase() !== "roboracer" && (
            <>
              <p className={styles.oiii}>Prize Pool:</p>
              <p className={styles.prize}>INR {card.prize}</p>
            </>
          )}
        </div>

        <div
          className={`${styles.actions} ${card.closed ? styles.closedActions : ""
            }`}
        >
          {user === null ? (
            <button onClick={handleGoogleSignIn} className={styles.btn}>
              Register
            </button>
          ) : card.closed ? (
            <div className={styles.closed}>Closed</div>
          ) : card.is_registered ? (
            <div className={styles.registered}>Registered</div>
          ) : card.name.toLowerCase() === "robocap league" ? (
            <a
              href="https://www.robocapleague.com/apply"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btn}
            >
              Register
            </a>
          ) : (
            <Link to={RegisterSelector(card.name)} className={styles.btn}>
              Register
            </Link>
          )}

          {user === null ? (
            <button onClick={handleGoogleSignIn} className={styles.explore}>
              Explore
            </button>
          ) : (
            <Link to={ExploreSelection(card.name)} className={styles.explore}>
              Explore
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const zonalData = [
  // { zonal: "Ropar", city: "IIT Ropar", date: "2nd Nov" },
  // { zonal: "Kolkata", city: "Regent Education and Research Foundation Group of Institutions", date: "9th Nov" },
  // { zonal: "Kanpur", city: "Chhatrapati Shahu ji Maharaj University", date: "8th Nov" },
  // { zonal: "Jamshedpur", city: "NIT Jamshedpur", date: "2nd Nov" },
  // { zonal: "Jaipur", city: "MNIT Jaipur", date: "8th Nov" },
  // { zonal: "Chennai", city: "Rajalakshmi Institute of Technology, Chennai", date: "2nd Nov" },
  // { zonal: "Bhubaneshwar", city: "Gandhi Institute for Education and Technology, Baniatangi", date: "2nd Nov" },
  { zonal: "Allahabad", city: "IIIT Allahabad, Prayagraj", date: "23nd Nov" },
  { zonal: "Navi Mumbai", city: "Bal Bharti (BBPS)", date: "27nd Nov" },
  { zonal: "Pune", city: "COEP, Wellesley Road, Shivajinagar", date: "23nd Nov" },
];

const Competitions = () => {
  const [cards, setCards] = useState([]);
  const { googleSignIn, user } = UserAuth();

  const google_id = user?.email;
  const [truckX, setTruckX] = useState(0);

  const handleSelectCompi = (compi, cityName) => {
    window.location.href = `/competitions/${encodeURIComponent(
      compi.name
    )}/register?city=${encodeURIComponent(cityName)}`;
  };

  useEffect(() => {
    const fetchCards = async () => {
      try {
        const response = await axios.get(
          "https://techfest.org/api/compi_card/",
          { headers: { "X-Email": google_id } }
        );
        setCards(response.data);
      } catch (error) {
        console.error("Error fetching compi cards:", error);
      }
    };
    fetchCards();
  }, [google_id]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setTruckX(scrollY * -0.5); // move left as you scroll
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleGoogleSignIn = async () => {
    try {
      await googleSignIn();
    } catch (error) {
      console.log("Google Sign-In Error:", error);
    }
  };

  const ExploreSelection = (name) => {
    if (name === "AUV") return "/auv";
    else if (name === "IFT") return "/ift";
    else if (name === "Int'l Drone Racing") return "/idrl";
    else return name;
  };

  const RegisterSelector = (name) => {
    if (name === "IFT") return "/ift";
    else return `${name}/register`;
  };

  const renderCards = (genre) => {
    const priorityCards = [];

    const sortedCards = cards
      .filter((card) => card.genre === genre)
      .sort((a, b) => {
        const aPriority = priorityCards.includes(a.name);
        const bPriority = priorityCards.includes(b.name);
        if (aPriority && !bPriority) return -1;
        if (!aPriority && bPriority) return 1;

        if (a.closed && !b.closed) return 1;
        if (!a.closed && b.closed) return -1;

        return 0; // keep other order unchanged
      });

    return sortedCards.map((card) => (
      <AnimatedCard
        key={card.id}
        card={card}
        user={user}
        handleGoogleSignIn={handleGoogleSignIn}
        RegisterSelector={RegisterSelector}
        ExploreSelection={ExploreSelection}
      />
    ));
  };
  // const renderCards = (genre) =>
  //   cards
  //     .filter((card) => card.genre === genre)
  //     .map((card) => (
  //       <AnimatedCard
  //         key={card.id}
  //         card={card}
  //         user={user}
  //         handleGoogleSignIn={handleGoogleSignIn}
  //         RegisterSelector={RegisterSelector}
  //         ExploreSelection={ExploreSelection}
  //       />
  //     ));

  return (
    <>
      {/* Background with truck */}
      {/* <div className={styles.compiBg}>
        <img
          src={compiBg}
          alt="Competition Background"
          className={styles.bgImage}
        />
        <img
          src={truck}
          alt="Truck"
          className={styles.truck}
          style={{ transform: `translateX(${truckX}px)` }}
        />
        <h1 className={styles.heading}>Competitions</h1>
        <div className={styles.scrollArrows}>
          <span></span>
          <span></span>
          <span></span>
        </div>
        <img src={pulse} alt="" className={styles.pulse} />
      </div> */}

      <div className={styles.competitionsContainer}>
        <h1 className={styles.heading}>Competitions</h1>
        <img src={mmc} className={styles.mmc} alt="" />

        {/* Compis */}
        <div className={styles.cardGrid}>{renderCards("2")}</div>

        <AnimatedText text="Wildcards" />
        <div className={styles.cardGrid}>{renderCards("4")}</div>

        <AnimatedText text="Automates" />
        <div className={styles.cardGrid}>{renderCards("5")}</div>

        <AnimatedText text="Ideates" />
        <div className={styles.cardGrid}>{renderCards("3")}</div>

        <AnimatedText text="Zonals" />
        <div className={styles.cardGrid}>{renderCards("1")}</div>

        {/* <div className={styles.zonalsSection}>
          <div className={styles.tableWrapper}>
            <table className={styles.zonalTable}>
              <thead>
                <tr>
                  <th>Upcoming Zonals</th>
                  <th>Venue</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {zonalData.map((item, index) => (
                  <tr key={index}>
                    <td>{item.zonal}</td>
                    <td>{item.city}</td>
                    <td>{item.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div> */}

        <ZonalMap onSelectCompi={handleSelectCompi} />

        {/* Contact */}
        <div className={styles.contact}>
          <span>
            Devam Jasani
            <br />
            <a href="tel:+918469218000">+91 8469218000</a>
            devam@techfest.org
          </span>
          <span>
            Vaibhav Avhad
            <br />
            <a href="tel:+919373189754">+91 9373189754</a>
            vaibhav@techfest.org
          </span>
          <span>
            Jaya Meena
            <br />
            <a href="tel:+917627057719">+91 7627057719</a>
            jaya@techfest.org
          </span>
        </div>
      </div>
    </>
  );
};

export default Competitions;
