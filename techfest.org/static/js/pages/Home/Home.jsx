import React, { useEffect, useState } from "react";
import styles from "./Home.module.css";
import "./../Media/stars.css";
import BackgroundAnimation from "./BackgroundAnimation";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import TFLogo from "./assets/TFlogo.png";
import ProjectorLeft from "./assets/projectorLeft1.png";
import ProjectorRight from "./assets/projectorRight1.png";
import LightLeft from "./assets/leftLight.png";
import LightRight from "./assets/rightLight.png";
import board from "./assets/board.png";
import vrMan from "./assets/vrMan.png";

import workshop from "./assets/workshop.png";
import compi from "./assets/compi.png";
import exhibition from "./assets/exhibition.png";
import lecture from "./assets/lecture.png";
import mmc from "./assets/mmc.png";
import devam from "./assets/nexus.png";
import HomeTimer from "./HomeTimer";

import axios from "axios";
import { toast } from "react-toastify";
import { UserAuth } from "../../context/AuthContext";
import CreateProfileModal from "../Profile/components/CreateProfileModal.jsx";

const Home = () => {
  const navigate = useNavigate();
  const { user, googleSignIn } = UserAuth();

  const isSignedIn = Boolean(user?.email);

  /* ================= SCROLL / UI STATE ================= */
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 700);
  const [showLeftLight, setShowLeftLight] = useState(false);
  const [showRightLight, setShowRightLight] = useState(false);
  const [flickerStarted, setFlickerStarted] = useState(false);
  const [videoIndex, setVideoIndex] = useState(0);
  const [glitchActive, setGlitchActive] = useState(false);

  const showBoard = scrollProgress >= 1;

  /* ================= PROFILE / PASS STATE ================= */
  const [profileData, setProfileData] = useState(null);
  const [profileExists, setProfileExists] = useState(false);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [passType, setPassType] = useState("general");

  /* ================= NOTIFICATIONS ================= */
  const [notifications, setNotifications] = useState([]);
  const [scheduleUrl, setScheduleUrl] = useState(null);

  useEffect(() => {
    const fetchSchedule = async () => {
      try {
        const res = await axios.get("https://techfest.org/api/schedule/");
        if (res.data.exists) {
          setScheduleUrl(res.data.url);
        }
      } catch (err) {
        console.error("Failed to fetch schedule");
      }
    };

    fetchSchedule();
  }, []);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await axios.get("https://techfest.org/api/notification/");
        setNotifications(res.data);
      } catch {
        console.error("Failed to fetch notifications");
      }
    };

    fetchNotifications();
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, []);

  /* ================= FETCH PROFILE ================= */
  useEffect(() => {
    if (!isSignedIn) {
      setProfileData(null);
      setProfileExists(false);
      return;
    }

    const fetchProfile = async () => {
      try {
        const res = await axios.get(
          "https://techfest.org/api/profile_detail/",
          {
            headers: { Email: user.email },
          }
        );

        if (res.data?.exists) {
          setProfileExists(true);
          setProfileData(res.data);
        } else {
          setProfileExists(false);
          setProfileData(null);
        }
      } catch {
        setProfileExists(false);
        setProfileData(null);
      }
    };

    fetchProfile();
  }, [isSignedIn, user?.email]);

  /* ================= RESIZE ================= */
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 700);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* ================= SCROLL ================= */
  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = window.innerHeight;
      const progress = Math.min(window.scrollY / maxScroll, 5);
      setScrollProgress(progress);
      setVideoIndex(progress >= 2 ? 1 : 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* ================= LIGHT FLICKER ================= */
  useEffect(() => {
    if (scrollProgress >= 1 && !flickerStarted) {
      setFlickerStarted(true);

      let count = 0;
      const interval = setInterval(() => {
        setShowLeftLight((p) => !p);
        setShowRightLight((p) => !p);
        count++;
        if (count > 6) {
          clearInterval(interval);
          setShowLeftLight(true);
          setShowRightLight(true);
        }
      }, 120);
    }

    if (scrollProgress < 1 && flickerStarted) {
      setFlickerStarted(false);
      setShowLeftLight(false);
      setShowRightLight(false);
    }
  }, [scrollProgress, flickerStarted]);

  /* ================= GENERAL PASS ================= */
  const handleGeneralPassClick = async () => {
    if (!isSignedIn) {
      try {
        await googleSignIn();
        toast.success("Signed in successfully");
      } catch {
        toast.error("Google sign-in failed");
      }
      return;
    }

    if (profileExists) {
      navigate("/profile");
      return;
    }

    setPassType("general");
    setCreateModalOpen(true);
  };

  /* ================= WORKSHOP / COMPI / ACCO PASS ================= */
  const handleWorkshopCompiAccoClick = async () => {
    if (!isSignedIn) {
      try {
        await googleSignIn();
        toast.success("Signed in successfully");
      } catch {
        toast.error("Google sign-in failed");
      }
      return;
    }

    if (profileExists) {
      navigate("/profile");
      return;
    }

    try {
      const res = await axios.get(
        "https://techfest.org/api/check-workshop-compi-acco/",
        {
          headers: {
            Email: user.email,
          },
        }
      );

      if (res.data.allowed) {
        setPassType("workshop_compi_acco");
        setCreateModalOpen(true);
      }
    } catch (err) {
      toast.error(
        err?.response?.data?.message ||
          "You are not registered for Workshop / Competition / Accommodation"
      );
    }
  };

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.backgroundLayer}>
        <BackgroundAnimation />
      </div>

      <div
        className={styles.blurOverlay}
        style={{ opacity: Math.min(scrollProgress, 1) }}
      />

      <div
        className={styles.logoContainer}
        style={{ opacity: 1 - scrollProgress }}
      >
        <img src={TFLogo} alt="Techfest Logo" className={styles.TFLogo} />

        {/* ================= PASS SELECTION BUTTONS ================= */}
        {/* {!profileExists ? (
          <div className={styles.passSelection}>
            <button
              className={styles.passBtn1}
              // onClick={handleGeneralPassClick}
            >
              General Visitor Pass Closed
            </button>

            <button
              className={styles.passBtn2}
              onClick={handleWorkshopCompiAccoClick}
            >
              Complete registration as Competition /Workshop & Accommodation
              participants (Day 3)
            </button>
          </div>
        ) : (
          <button
            className={styles.registerBtn}
            onClick={() => navigate("/profile")}
          >
            View Your Pass
          </button>
        )} */}

        {/* {scheduleUrl && (
          <a
            href={scheduleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.scheduleBtn}
          >
            Download Schedule Booklet
          </a>
        )} */}

        {/* ================= NOTIFICATIONS ================= */}
        {/* <div className={styles.notifications}>
          <div className={styles.notifHeader}>
            Important Instructions to Follow
          </div>

          <div className={styles.notifScroller}>
            {notifications.length === 0 && (
              <p className={styles.noNotif}>No instructions yet</p>
            )}

            {notifications.map((notif) => (
              <div key={notif.notif_id} className={styles.notifItem}>
                <strong>{notif.notif_title}</strong>
                <p>{notif.notification_desc}</p>
              </div>
            ))}
          </div>
        </div> */}

        {/* <div className={styles.work}>
          Workshop venue is <br /> Lecture Hall Complex
        </div> */}
      </div>

      {/* ================= CREATE PROFILE MODAL ================= */}
      {createModalOpen && !profileExists && (
        <CreateProfileModal
          user={user}
          passType={passType}
          onClose={() => setCreateModalOpen(false)}
        />
      )}
    </div>
  );
};

export default Home;