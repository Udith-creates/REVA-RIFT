import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { UserAuth } from "./../../../context/AuthContext.js";
import styles from "./Cards.module.css";
import iftCard from "./../assets/iftCard.svg";
import iftLeft from "./../assets/iftLeft.png";
import iftRight from "./../assets/iftRight.png";

const Cards = () => {
    const [data, setData] = useState([]);
    const [redirectCategory, setRedirectCategory] = useState(null);
    const { googleSignIn, user } = UserAuth();
    const navigate = useNavigate();

    const handleGoogleSignIn = async (category) => {
        try {
            setRedirectCategory(category);
            await googleSignIn();
        } catch (error) {
            console.log(error);
        }
    };

    const google_id = user?.email;

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get("https://techfest.org/api/ift/", {
                    headers: {
                        "X-Email": google_id || "",
                    },
                });
                // setData(response.data);
                const sortedData = response.data.sort(
                    (a, b) => a.ift_id - b.ift_id
                );
                setData(sortedData);
            } catch (error) {
                console.error("Error fetching IFT data:", error);
            }
        };
        fetchData();
    }, [google_id]);

    useEffect(() => {
        if (user && redirectCategory) {
            navigate(`${redirectCategory}/register`);
            setRedirectCategory(null);
        }
    }, [user, redirectCategory, navigate]);

    const card = () => {
        return data.map((data) => (
            <div key={data.ift_id} className={styles.card}>
                {/* <div className={styles.compi_card}> */}
                {/* <div className={styles.card}> */}

                <img src={iftCard} alt="" className={styles.compiCard} />
                <img src={iftLeft} alt="" className={styles.chotuLeft} />
                <img src={iftRight} alt="" className={styles.chotuRight} />

                <div className={styles.cardInfo}>
                    {/* <h3>{data.category}</h3> */}
                    <p className={styles.name}>{data.category}</p>
                    <img
                        src={`https://techfest.org${data.img}`}
                        alt=""
                        className={styles.image}
                    />
                </div>
                <div className={styles.actions}>
                    {/* Registration Logic */}
                    {user === null ? (
                        <div className={styles.btn}>
                            <button
                                onClick={() => handleGoogleSignIn(data.category)}
                                className={styles.btn}
                            >
                                Register
                            </button>
                        </div>
                    ) : data.is_registered ? (
                        <div className={styles.registered}>Registered</div>
                    ) : data.closed ? (
                        <div className={styles.closed}>Closed</div>
                    ) : (
                        <div className={styles.btn}>
                            <Link to={`${data.category}/register`}>Register</Link>
                        </div>
                    )}
                    <div className={styles.explore}>
                        {data.statement && (
                            <a
                                className={styles.psExplore}
                                href={`https://techfest.org${data.statement}`}
                                target="_blank"
                                rel="noreferrer"
                            >
                                Explore
                            </a>
                        )}
                    </div>
                </div>
                {/* </div> */}
            </div>
        ));
    };

    return (
        <div className={styles.Technorion}>
            <div className="blackGradient-to-bottom" />
            <div className="technorion_cards">
                <div className="container" style={{ maxWidth: "100%" }}>
                    <div className={styles.cardsContainer}>{card()}</div>
                </div>
            </div>
        </div>
    );
};

export default Cards;
