import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import styles from "./ComboWorkInternal.module.css";
import internalVideo from "./../../Competitions/assets/internalBg.mp4";
import { UserAuth } from "./../../../context/AuthContext";
import { toast } from "react-toastify";

const ComboWorkInternal = () => {
  const { user, googleSignIn } = UserAuth();
  const google_id = user?.email;

  const { comboName } = useParams();
  const [combo, setCombo] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`https://techfest.org/api/workshops/combos/${comboName}/`, {
      headers: google_id ? { "X-Email": google_id } : {},
    })
      .then((res) => res.json())
      .then((data) => {
        setCombo(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [comboName, google_id]);

  // ⭐ ACTION BUTTON LOGIC (same as WorkInternal)
  const renderActionButton = () => {
    if (!user) {
      return (
        <button className={styles.regBtn} onClick={googleSignIn}>
          Register
        </button>
      );
    }

    if (combo.closed) {
      return (
        <button className={styles.regBtn} disabled>
          Sold Out
        </button>
      );
    }

    if (combo.is_registered) {
      return (
        <a
          className={styles.regBtn}
          href={combo.paymentLink}
          target="_blank"
          rel="noreferrer"
        >
          Pay Now
        </a>
      );
    }

    return (
      <Link to={`/workshops/combos/${comboName}/register`}>
        <button className={styles.regBtn}>Register Combo</button>
      </Link>
    );
  };

  if (loading) return <div className={styles.loader}>Loading...</div>;
  if (!combo) return <div className={styles.error}>Combo not found.</div>;

  const openWorkshop = (name) => navigate(`/workshops/${name}`);

  return (
    <div className={styles.comboContainer}>
      {/* Background */}
      <video className={styles.bgVideo} autoPlay muted loop playsInline>
        <source src={internalVideo} type="video/mp4" />
      </video>

      <div className={styles.wrapper}>
        <h1 className={styles.title}>{combo.name}</h1>

        <div className={styles.cardRow}>
          {/* Workshop 1 */}
          <div className={styles.card}>
            <img
              src={`https://techfest.org${combo.workshop1.workshopImg}`}
              className={styles.workImg}
              onClick={() => openWorkshop(combo.workshop1.name)}
              alt={combo.workshop1.name}
            />
            <h3 className={styles.wName}>{combo.workshop1.name}</h3>
            <button
              className={styles.exploreBtn}
              onClick={() => openWorkshop(combo.workshop1.name)}
            >
              Explore
            </button>
          </div>

          {/* Workshop 2 */}
          <div className={styles.card}>
            <img
              src={`https://techfest.org${combo.workshop2.workshopImg}`}
              className={styles.workImg}
              onClick={() => openWorkshop(combo.workshop2.name)}
              alt={combo.workshop2.name}
            />
            <h3 className={styles.wName}>{combo.workshop2.name}</h3>
            <button
              className={styles.exploreBtn}
              onClick={() => openWorkshop(combo.workshop2.name)}
            >
              Explore
            </button>
          </div>
        </div>

        <div className={styles.actionBtnWrapper}>{renderActionButton()}</div>

      </div>
    </div>
  );
};

export default ComboWorkInternal;
