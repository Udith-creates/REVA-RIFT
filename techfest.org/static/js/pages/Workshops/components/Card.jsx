import React from "react";
import styles from "./Card.module.css";
import { Link, useNavigate } from "react-router-dom";
import { UserAuth } from "./../../../context/AuthContext";

import workshopCard from "./../assets/workshopCard.svg";
import redWorkshopCard from "./../assets/redWorkshopCard.svg";
import chotuLeft from "./../../Competitions/assets/chotuLeft.png";
import redChotuLeft from "./../../Competitions/assets/redChotuLeft.png";
import chotuRight from "./../../Competitions/assets/chotuRight.png";
import redChotuRight from "./../../Competitions/assets/redChotuRight.png";

const Card = ({ card }) => {
  const navigate = useNavigate();
  const { googleSignIn, user } = UserAuth();

  const handleGoogleSignIn = async () => {
    try {
      await googleSignIn();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div key={card.id} className="col-lg-3 col-md-4 col-sm-6 col-12">
      <div className={styles.card}>
        <img
          src={card.closed ? redWorkshopCard : workshopCard}
          className={styles.workshopCard}
          alt="card"
        />

        <img
          src={card.closed ? redChotuLeft : chotuLeft}
          className={styles.motuLeft}
          alt="card"
        />
        {/* <img src={motuLeft} className={styles.motuLeft} alt="card" /> */}
        <img
          src={card.closed ? redChotuRight : chotuRight}
          className={styles.motuRight}
          alt="card"
        />
        {/* <img src={motuRight} className={styles.motuRight} alt="card" /> */}

        <div className={styles.cardInfo}>
          <img
            src={`https://techfest.org${card.workshopImg}`}
            alt={card.name}
            className={styles.image}
          />
          <div className={styles.overlay}>
            <p className={styles.overlayText}>{card.desc}</p>
          </div>
          <p className={styles.name}>{card.name}</p>
          <p className={styles.oiii}>Price</p>
          <p className={styles.prize}>₹{card.prize}</p>
          <p className={styles.ex_prize}>₹{card.ex_prize}</p>
        </div>

        <div className={styles.card_regexp}>
          {user === null ? (
            <div
              className={styles.card_reg}
              onClick={handleGoogleSignIn}
              role="button"
              tabIndex={0}
            >
              Register
            </div>
          ) : card.closed ? (
            <div className={styles.card_reg}>Sold Out</div>
          ) : card.is_registered ? (
            <div className={styles.card_reg}>
              <Link to={`${card.paymentLink}`}>Pay Now</Link>
            </div>
          ) : (
            <div className={styles.card_reg}>
              <Link to={`${card.name}/register`}>Register</Link>
            </div>
          )}

          <button
            onClick={async () => {
              if (!user) {
                await handleGoogleSignIn();
              } else {
                navigate(card.name);
              }
            }}
            className={styles.explore_btn}
          >
            Explore
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;
