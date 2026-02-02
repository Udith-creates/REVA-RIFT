import React from "react";
import axios from "axios";
import { toast } from "react-toastify";
import styles from "./ProfileCard.module.css";
import EntryPass from "./EntryPass";
import { UserAuth } from "./../../../context/AuthContext.js";

const ALL_DAYS = ["day0", "day1", "day2", "day3"];

const ProfileCard = ({ profile }) => {
  const { user } = UserAuth();
  if (!profile) return null;

  const cardTheme = profile.is_vip ? styles.vipCard : styles.card;
  const nameTheme = profile.is_vip ? styles.vipName : styles.name;
  const tfidTheme = profile.is_vip ? styles.vipTFID : styles.tfid;
  const avatarTheme = profile.is_vip ? styles.vipAvatar : styles.avatar;

  const ownedDays = Array.isArray(profile.days) ? profile.days : [];
  const availableDays = ALL_DAYS.filter((day) => !ownedDays.includes(day));

  const addDayPass = async (day) => {
    try {
      await axios.post(
        "https://techfest.org/api/profile/add-day-pass/",
        { day },
        {
          headers: {
            Email: user.email,
          },
        }
      );

      toast.success(`${day.toUpperCase()} pass added`);
      window.location.reload();
    } catch (err) {
      toast.error(err.response?.data?.error || "Failed to add day pass");
    }
  };

  return (
    <>
      {/* PROFILE CARD */}
      <div className={cardTheme}>
        {profile.is_vip && <div className={styles.vipBadge}>VIP PASS</div>}

        <img src={profile.profile_pic} alt="Profile" className={avatarTheme} />

        <h3 className={nameTheme}>{profile.name}</h3>
        <p className={tfidTheme}>{profile.unique_id}</p>

        <div className={styles.info}>
          {/* <span>{profile.city}</span> */}
          <span>
            {(profile.govt_id_type || "").toUpperCase()} • ****
            {profile.govt_id_last4}
          </span>
        </div>

        {/* EXISTING DAY PASSES */}
        {ownedDays.length > 0 && (
          <div className={styles.dayPasses}>
            {ownedDays.map((day) => (
              <EntryPass key={day} profile={profile} day={day} />
            ))}
          </div>
        )}

        {profile.is_vip && (
          <div className={styles.instruction}>
            <ul>
              <li>Valid for expedited entry and exit through the main gates</li>
              <li>
                Grants priority access to Exhibitions, Lectures, TechConnect
                sessions.
              </li>
              <li>
                This VIP pass does <b>not</b> grant access to night events
              </li>
              <li>
                Misuse of this pass may result in revocation of privileges
              </li>
            </ul>
          </div>
        )}
      </div>

      {/* ADD MORE DAY PASSES */}
      {/* {availableDays.length > 0 && (
        <div className={styles.addMoreDays}>
          <h4 className={styles.addTitle}>Extend Your Entry Access</h4>
          <p className={styles.addSubtitle}>
            Secure passes for additional Techfest days
          </p>

          <div className={styles.dayOptions}>
            {availableDays.map((day) => (
              <button
                key={day}
                className={styles.addDayBtn}
                onClick={() => addDayPass(day)}
              >
                Get {day.toUpperCase()} Pass
              </button>
            ))}
          </div>
        </div>
      )} */}
    </>
  );
};

export default ProfileCard;
