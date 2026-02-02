import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./MobileMenu.module.css";

const MobileMenu = ({ user, googleSignIn }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLinkClick = async (path) => {
    if (path === "/accodetails" && !user) {
      try {
        await googleSignIn();
      } catch (err) {
        console.error("Sign-in error:", err);
        return;
      }
    }
    setIsOpen(false);
    navigate(path);
  };

  const handleOverlayClick = (e) => {
    if (e.target.classList.contains(styles.overlay)) {
      setIsOpen(false);
    }
  };

  return (
    <div className={styles.mobileMenuContainer}>
      {/* Hamburger / Cross */}
      <button
        className={`${styles.hamburger} ${isOpen ? styles.open : ""}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Menu"
      >
        <span className={styles.one}></span>
        <span className={styles.two}></span>
        <span className={styles.three}></span>
      </button>

      {/* Overlay */}
      <div
        className={`${styles.overlay} ${isOpen ? styles.show : ""}`}
        onClick={handleOverlayClick}
      >
        <div className={styles.menuOptions}>
          {/* <button onClick={() => handleLinkClick("/aboutus/smp")}>
            SOCIAL MEDIA PARTNERS
          </button> */}
          <button onClick={() => handleLinkClick("/sponsors")}>
            SPONSORS
          </button>
          <button onClick={() => handleLinkClick("/aboutus/history")}>
            HISTORY
          </button>
          <button onClick={() => handleLinkClick("/store")}>
            STORE
          </button>
          {/* <button onClick={() => handleLinkClick("/aboutus/merch")}>
            MEDIA
          </button> */}
          <button onClick={() => handleLinkClick("/aboutus/legals")}>
            LEGALS
          </button>
          <button onClick={() => handleLinkClick("/aboutus/recognition")}>
            RECOGNITION
          </button>
          <button onClick={() => handleLinkClick("/aboutus/gallery")}>
            GALLERY
          </button>
          <button onClick={() => handleLinkClick("/contactus")}>
            CONTACT US
          </button>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
