import React, { useState, useEffect } from "react";
import styles from "./Profile.module.css";
import AvatarModal from "./AvatarModal";
import avatarData from "./avatarData";
import { toast } from "react-toastify";
import { UserAuth } from "./../../context/AuthContext.js";
import { useNavigate } from "react-router-dom";
import logout from "./assets/logout.svg";
import TypingText from "../../components/TypingText/TypingText.jsx";
import axios from "axios";
import CreateProfileModal from "./components/CreateProfileModal.jsx";
import ProfileCard from "./components/ProfileCard.jsx";

const Profile = () => {
  const { user, logOut, googleSignIn } = UserAuth();
  const navigate = useNavigate();

  /* ================= CORE STATE ================= */
  const isSignedIn = Boolean(user?.email);

  const [selectedAvatar, setSelectedAvatar] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);

  const [profileData, setProfileData] = useState(null);
  const [profileExists, setProfileExists] = useState(false);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [passType, setPassType] = useState("general"); // New state for pass type

  const [competitions, setCompetitions] = useState([]);
  const [workshops, setWorkshops] = useState([]);

  /* ================= AVATAR ================= */
  useEffect(() => {
    const savedAvatar = localStorage.getItem("selectedAvatar");
    if (savedAvatar !== null) {
      setSelectedAvatar(parseInt(savedAvatar, 10));
    }
  }, []);

  const handleAvatarSelect = (index) => {
    setSelectedAvatar(index);
    localStorage.setItem("selectedAvatar", index);
    setModalOpen(false);
  };

  /* ================= FETCH COMPETITIONS & WORKSHOPS ================= */
  useEffect(() => {
    if (!isSignedIn) return;

    const fetchExtras = async () => {
      try {
        const [compiRes, workRes] = await Promise.all([
          axios.get("https://techfest.org/api/profile_compi/", {
            headers: { Email: user.email },
          }),
          axios.get("https://techfest.org/api/profile_workshop/", {
            headers: { Email: user.email },
          }),
        ]);

        setCompetitions(compiRes.data?.competitions || []);
        setWorkshops(workRes.data?.workshops || []);
      } catch (err) {
        console.error(err);
      }
    };

    fetchExtras();
  }, [isSignedIn, user?.email]);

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

    setPassType("general"); // Set pass type to general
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
        setPassType("workshop_compi_acco"); // Set pass type to workshop/compi/acco
        setCreateModalOpen(true);
      }
    } catch (err) {
      toast.error(
        err?.response?.data?.message ||
          "You are not registered for Workshop / Competition / Accommodation"
      );
    }
  };

  /* ================= SIGN OUT ================= */
  const handleSignOut = async () => {
    try {
      await logOut();
      toast.success("Signed out successfully");
      navigate("/");
    } catch {
      toast.error("Failed to sign out");
    }
  };

  /* ================= UI ================= */
  return (
    <div
      className={`${styles.profileContainer} ${
        styles[`theme${selectedAvatar}`]
      }`}
    >
      {/* LEFT SIDE */}
      <div className={styles.leftSide}>
        <div className={styles.avatarImageWrapper}>
          <img
            src={avatarData[selectedAvatar].full}
            alt="Avatar"
            className={styles.avatarImage}
          />

          <div className={styles.avatarOverlay}>
            <TypingText
              text={`Terminal live...\n${
                user?.displayName || "User"
              } connected`}
              delay={100}
            />

            <button
              className={styles.overlayBtn}
              onClick={() => setModalOpen(true)}
            >
              Change Avatar
            </button>
          </div>

          {modalOpen && (
            <AvatarModal
              avatars={avatarData}
              onClose={() => setModalOpen(false)}
              onSelect={handleAvatarSelect}
            />
          )}
        </div>

        <div className={styles.email}>Login Email : {user?.email}</div>

        {/* PROFILE / ENTRY PASS SECTION */}
        <div className={styles.personalProfile}>
          {!isSignedIn ? (
            <button
              className={styles.databutton}
              onClick={() => toast.error("Please sign in with Google first")}
            >
              Sign in to Get Entry Pass
            </button>
          ) : profileExists && profileData ? (
            <ProfileCard profile={profileData} />
          ) : (
            <div className={styles.entryPass}>
              <span
                className={styles.passBtn1}
                // onClick={handleGeneralPassClick}
              >
                General Visitor Pass Closed
              </span>

              <span
                className={styles.passBtn2}
                onClick={handleWorkshopCompiAccoClick}
              >
                Complete registration as Competition /Workshop & Accommodation
                participants
              </span>
            </div>
          )}

          {/* CREATE PROFILE MODAL - Pass the passType prop */}
          {createModalOpen && !profileExists && (
            <CreateProfileModal
              user={user}
              passType={passType}
              onClose={() => setCreateModalOpen(false)}
            />
          )}
        </div>

        <div className={styles.instructions}>
          <ul>
            <li>
            If your accommodation was booked under a group, the group leader must complete registration using Option 2; other members should obtain a General Visitor Pass.
            </li>
            <li>If you cannot register using Option 2 with your email, generate a General Visitor Pass.</li>
          </ul>
          <div>
            
          </div>
        </div>
      </div>

      {/* LOGOUT */}
      {isSignedIn && (
        <button onClick={handleSignOut} className={styles["sign-out-button"]}>
          <img src={logout} alt="Logout" />
        </button>
      )}
    </div>
  );
};

export default Profile;