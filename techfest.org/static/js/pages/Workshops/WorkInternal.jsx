import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { UserAuth } from "./../../context/AuthContext";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import styles from "./WorkInternal.module.css";

import leftShutter from "./../Competitions/assets/leftShutter.svg";
import rightShutter from "./../Competitions/assets/rightShutter.svg";
import internalVideo from "./../Competitions/assets/internalBg.mp4";

const WorkInternal = () => {
  const { user, googleSignIn } = UserAuth();
  const { workName } = useParams();
  const navigate = useNavigate();
  const [workshop, setWorkshop] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("details");
  const [animating, setAnimating] = useState(false);

  const google_id = user?.email;

  useEffect(() => {
    fetch(`https://techfest.org/api/workshop/${workName}/`, {
      headers: google_id ? { "X-Email": google_id } : {}, // allow fetch even if not logged in
    })
      .then((res) => res.json())
      .then((data) => {
        setWorkshop(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch workshop details:", err);
        setLoading(false);
      });
  }, [workName, google_id]);

  if (loading) return <div className={styles.loader}>Loading...</div>;
  if (!workshop) return <div className={styles.error}>Workshop not found.</div>;

  const handleGoogleSignIn = async () => {
    try {
      await googleSignIn();
    } catch (error) {
      toast.error("Login failed. Please try again.");
    }
  };

  const renderActionButton = () => {
    if (!user) {
      // show login requirement only at Register stage
      return (
        <button className={styles.regBtn} onClick={handleGoogleSignIn}>
          Register
        </button>
      );
    }

    if (workshop.closed) {
      return (
        <button className={styles.regBtn} disabled>
          Sold Out
        </button>
      );
    }

    if (workshop.is_registered) {
      return (
        <a
          className={styles.regBtn}
          href={workshop.paymentLink}
          target="_blank"
          rel="noreferrer"
        >
          Pay Now
        </a>
      );
    }

    return (
      <Link to="register">
        <button className={styles.regBtn}>Register</button>
      </Link>
    );
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "details":
        return (
          <div className={styles.detailsSection}>
            {workshop.exclusiveBenefits && (
              <div className={styles.detailItemFull}>
                <h3>Exclusive Benefits</h3>
                <p>{workshop.exclusiveBenefits}</p>
              </div>
            )}

            <div className={styles.detailFlex}>
              {workshop.sponsorImg && (
                <div className={styles.detailItem}>
                  <h3>Sponsored By</h3>
                  <a
                    href={workshop.sponsorLink}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img
                      src={`https://techfest.org${workshop.sponsorImg}`}
                      alt="Sponsor"
                      className={styles.sponsorImg}
                    />
                  </a>
                </div>
              )}
              {workshop.date && (
                <div className={styles.detailItem}>
                  <h3>Date</h3>
                  <p>{workshop.date}</p>
                </div>
              )}
              {workshop.venue && (
                <div className={styles.detailItem}>
                  <h3>Venue</h3>
                  <p>{workshop.venue}</p>
                </div>
              )}
              {workshop.duration && (
                <div className={styles.detailItem}>
                  <h3>Duration</h3>
                  <p>{workshop.duration}</p>
                </div>
              )}
            </div>
          </div>
        );
      case "discounts":
        return workshop.discounts || "No discounts available.";
      case "rules":
        return workshop.rules || "No rules provided.";
      case "contact":
        return workshop.contact || "No contact info provided.";
      default:
        return "";
    }
  };

  const handleTabClick = (tab) => {
    if (tab === activeTab) return;
    setAnimating(true);
    setTimeout(() => {
      setActiveTab(tab);
      setAnimating(false);
    }, 500);
  };

  return (
    <div className={styles.workIntContainer}>
      {/* Background Video */}
      <video className={styles.bgVideo} autoPlay muted loop playsInline>
        <source src={internalVideo} type="video/mp4" />
      </video>

      <div className={styles.wrapper}>
        {/* LEFT */}
        <div className={styles.leftPanel}>
          <img
            className={styles.mainImg}
            src={`https://techfest.org${workshop.workshopImg}`}
            alt={`${workshop.name} banner`}
          />
          <div className={styles.desc}>{renderActionButton()}</div>
          {workshop.probStatement && (
            <a
              className={styles.downloadBtn}
              href={`https://techfest.org${workshop.probStatement}`}
              target="_blank"
              rel="noreferrer"
            >
              Content
            </a>
          )}
          {workshop.WAlink && (
            <a
              className={styles.whatsappBtn}
              href={workshop.WAlink}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp Group
            </a>
          )}
        </div>

        {/* RIGHT */}
        <div className={styles.rightPanel}>
          <div className={styles.headerSection}>
            <h1 className={styles.header}>{workshop.name}</h1>
            <div className={styles.prizeSection}>
              <p className={styles.prize}>₹{workshop.prize}</p>
              <p className={styles.ex_prize}>₹{workshop.ex_prize}</p>
            </div>
          </div>
          <div
            className={`${styles.customBoxWrapper} ${
              animating ? styles.animating : ""
            }`}
          >
            <img src={leftShutter} className={styles.leftShutter} alt="" />
            <img src={rightShutter} className={styles.rightShutter} alt="" />
            <div className={styles.customBox}>
              <div className={styles.content}>{renderTabContent()}</div>
            </div>
          </div>

          <div className={styles.tabMenu}>
            {["details", "discounts", "rules", "contact"].map((tab) => (
              <button
                key={tab}
                className={`${styles.tabButton} ${
                  activeTab === tab ? styles.active : ""
                }`}
                onClick={() => handleTabClick(tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkInternal;