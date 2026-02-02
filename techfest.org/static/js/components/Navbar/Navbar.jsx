import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { UserAuth } from "../../context/AuthContext.js";
import styles from "./Navbar.module.css";
import logo from "./assets/techfest.svg";
import avatarData from "./../../pages/Profile/avatarData"; 
import MobileMenu from "./MobileMenu.jsx";

const Navbar = () => {
  const { user, googleSignIn } = UserAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedAvatar, setSelectedAvatar] = useState(0);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const updateAvatar = () => {
      const savedAvatar = localStorage.getItem("selectedAvatar");
      if (savedAvatar !== null) {
        setSelectedAvatar(parseInt(savedAvatar));
      }
    };
    updateAvatar();
    window.addEventListener("storage", updateAvatar);
    return () => window.removeEventListener("storage", updateAvatar);
  }, []);

  const handleGoogleSignIn = async () => {
    try {
      await googleSignIn();
      navigate("/profile");
    } catch (error) {
      console.error(error);
      toast.error("Failed to sign in. Please try again.");
    }
  };

  const handleSignUpClick = () => {
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  // Active path detection
  const isActive = (path) => location.pathname.startsWith(path);

  return (
    <>
      <nav className={styles.navbar}>
        {/* Left section: Hamburger + Logo */}
        <div className={styles.leftSection}>
          {window.innerWidth < 700 && (
            <MobileMenu user={user} googleSignIn={googleSignIn} />
          )}
          <div className={styles.logoContainer}>
            <a href="/">
              <img src={logo} alt="TF Logo" className={styles.logo} />
            </a>
          </div>
        </div>

        {/* Center: Links (only on desktop) */}
        {window.innerWidth >= 700 && (
          <div className={styles.navLinks}>
            <Link
              to="/accommodation"
              className={`${styles.link} ${isActive("/accommodation") ? styles.active : ""}`}
            >
              ACCOMMODATION
            </Link>
            <Link
              to="/workshops"
              className={`${styles.link} ${isActive("/workshops") ? styles.active : ""}`}
            >
              WORKSHOPS
            </Link>
            <Link
              to="/competitions"
              className={`${styles.link} ${isActive("/competitions") ? styles.active : ""}`}
            >
              COMPETITIONS
            </Link>
          </div>
        )}

        {/* Right: Sign-in / Profile */}
        <div className={styles.authSection}>
          {user?.displayName ? (
            <img
              src={avatarData[selectedAvatar]?.profile}
              alt="Avatar"
              className={styles.avatarImage}
              onClick={() => navigate("/profile")}
            />
          ) : (
            <div className={styles.authButtons}>
              <button
                onClick={handleGoogleSignIn}
                className={styles["sign-in-button"]}
              >
                <span>SIGN IN</span>
              </button>
              {/* <button
                onClick={handleSignUpClick}
                className={styles["sign-up-button"]}
              >
                <span>SIGN UP</span>
              </button> */}
            </div>
          )}
        </div>
      </nav>

      {/* Modal for Registration Closed */}
      {showModal && (
        <div className={styles.modalOverlay} onClick={closeModal}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button className={styles.closeButton} onClick={closeModal}>
              &times;
            </button>
            <h2 className={styles.modalTitle}>Registration Closed</h2>
            <p className={styles.modalText}>
              We're sorry, but registration for this event has been closed. 
              Thank you for your interest!
            </p>
            <button className={styles.modalOkButton} onClick={closeModal}>
              OK
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;