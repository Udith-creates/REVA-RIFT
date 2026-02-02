import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import styles from "./SidebarLeft.module.css";

import home from "./assets/home.svg";
import events from "./assets/events.svg";
import contact from "./assets/contactus.svg";
import aboutus from "./assets/aboutus.svg";
import sponsors from "./assets/sponsors.svg";
import accommodation from "./assets/acco.svg";
import competitions from "./assets/competition.svg";
import workshops from "./assets/workshop.svg";
import store from "./assets/store.svg";

const SidebarLeft = () => {
  const [hoveredAbout, setHoveredAbout] = useState(false);
  const [hoveredEvents, setHoveredEvents] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 700);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 700);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleMobileMenu = (type) => {
    if (type === "about") {
      setHoveredAbout(!hoveredAbout);
      setHoveredEvents(false);
    } else if (type === "events") {
      setHoveredEvents(!hoveredEvents);
      setHoveredAbout(false);
    }
  };

  return (
    <div className={styles.sidebar}>
      {/* Home */}
      <Link
        to="/"
        className={styles.labelledIcon}
        onClick={() => {
          if (isMobile) {
            setHoveredEvents(false);
            setHoveredAbout(false);
          }
        }}
      >
        <div className={styles.icon}>
          <img src={home} alt="HOME" />
        </div>
        <span>HOME</span>
      </Link>

      {/* Events (dropdown) */}
      <div
        className={styles.hoverItem}
        onMouseEnter={() => !isMobile && setHoveredEvents(true)}
        onMouseLeave={() => !isMobile && setHoveredEvents(false)}
        onClick={() => isMobile && toggleMobileMenu("events")}
      >
        <div className={styles.labelledIcon}>
          <div className={styles.icon}>
            <img src={events} alt="Events" />
          </div>
          <span>EVENTS</span>
        </div>
        {(hoveredEvents || (!isMobile && hoveredEvents)) && (
          <div
            className={`${styles.hoverMenu} ${isMobile ? styles.mobileMenuEvents : ""
              }`}
          >
            <Link to="/fullthrottle">Int'l Full Throttle</Link>
            <Link to="/robowars">Int'l Robowars</Link>
            <Link to="/idrl">Int'l Drone Racing Competition</Link>
            {/* <Link to="/esports">Esports</Link> */}
            <Link to="/pokemon">Pokémon</Link>
            <Link to="/exhibitions">Exhibitions</Link>
            <Link to="/lectures">Lectures</Link>
            <Link to="/twmun">TWMUN</Link>
            <Link to="/summit">Int'l Summit</Link>
            <Link to="/innovationchallenge">Innovation Challenge</Link>
            <Link to="/edufair">Education Fair</Link>

            
          </div>
        )}
      </div>

      {/* Contact */}
      {/* <Link
        to="/contactus"
        className={styles.labelledIcon}
        onClick={() => {
          if (isMobile) {
            setHoveredEvents(false);
            setHoveredAbout(false);
          }
        }}
      >
        <div className={styles.icon}>
          <img src={contact} alt="Contact" />
        </div>
        <span>CONTACT</span>
      </Link> */}
      {/* Contact (Desktop) */}
      {!isMobile && (
        <Link
          to="/contactus"
          className={styles.labelledIcon}
          onClick={() => {
            setHoveredEvents(false);
            setHoveredAbout(false);
          }}
        >
          <div className={styles.icon}>
            <img src={contact} alt="Contact" />
          </div>
          <span>CONTACT</span>
        </Link>
      )}

      {/* Accommodation (Mobile) */}
      {isMobile && (
        <Link
          to="/accommodation"
          className={styles.labelledIcon}
          onClick={() => {
            setHoveredEvents(false);
            setHoveredAbout(false);
          }}
        >
          <div className={styles.icon}>
            <img src={accommodation} alt="Accommodation" />
          </div>
          <span>ACCOMMODATION</span>
        </Link>
      )}

      {/* Desktop: About Us + Sponsors */}
      {!isMobile && (
        <>
          <div
            className={styles.hoverItem}
            onMouseEnter={() => !isMobile && setHoveredAbout(true)}
            onMouseLeave={() => !isMobile && setHoveredAbout(false)}
            onClick={() => isMobile && toggleMobileMenu("about")}
          >
            <div className={styles.labelledIcon}>
              <div className={styles.icon}>
                <img src={aboutus} alt="About Us" />
              </div>
              <span>ABOUT US</span>
            </div>
            {(hoveredAbout || (!isMobile && hoveredAbout)) && (
              <div
                className={`${styles.hoverMenu} ${isMobile ? styles.mobileMenuAboutUs : ""
                  }`}
              >
                {/* <Link to="/aboutus/smp">Social Media Partners</Link> */}
                <Link to="/aboutus/history">History</Link>
                <Link to="/aboutus/media">Media</Link>
                <Link to="/aboutus/legals">Legals</Link>
                <Link to="/aboutus/recognition">Recognition</Link>
                <Link to="/aboutus/gallery">Gallery</Link>
                <Link to="/aboutus/SMP">SMP</Link>


              </div>
            )}
          </div>

          <Link
            to="/sponsors"
            className={styles.labelledIcon}
            onClick={() => {
              if (isMobile) {
                setHoveredEvents(false);
                setHoveredAbout(false);
              }
            }}
          >
            <div className={styles.icon}>
              <img src={sponsors} alt="Sponsors" />
            </div>
            <span>SPONSORS</span>
          </Link>

          <Link
            to="/store"
            className={styles.labelledIcon}
            onClick={() => {
              if (isMobile) {
                setHoveredEvents(false);
                setHoveredAbout(false);
              }
            }}
          >
            <div className={styles.icon}>
              <img src={store} alt="Store" />
            </div>
            <span>STORE</span>
          </Link>
        </>
      )}

      {isMobile && (
        <>
          <Link
            to="/competitions"
            className={styles.labelledIcon}
            onClick={() => {
              setHoveredEvents(false);
              setHoveredAbout(false);
            }}
          >
            <div className={styles.icon}>
              <img src={competitions} alt="Competitions" />
            </div>
            <span>COMPETITIONS</span>
          </Link>

          <Link
            to="/workshops"
            className={styles.labelledIcon}
            onClick={() => {
              setHoveredEvents(false);
              setHoveredAbout(false);
            }}
          >
            <div className={styles.icon}>
              <img src={workshops} alt="Workshops" />
            </div>
            <span>WORKSHOPS</span>
          </Link>
        </>
      )}
    </div>
  );
};

export default SidebarLeft;
