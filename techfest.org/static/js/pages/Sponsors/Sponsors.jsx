import React, { useEffect, useState } from "react";
import styles from "./Sponsors.module.css";
import AnimatedHeading from "../../components/AnimatedHeading/AnimatedHeading";

const Sponsors = () => {
  const [sponsors, setSponsors] = useState([]);

  useEffect(() => {
    fetch("https://techfest.org/api/sponsors/")
      .then((res) => res.json())
      .then((data) => setSponsors(data));
  }, []);

  const groupedSponsors = sponsors.reduce((groups, sponsor) => {
    if (!groups[sponsor.category]) groups[sponsor.category] = [];
    groups[sponsor.category].push(sponsor);
    return groups;
  }, {});

  const renderRow = (category) => {
    if (!groupedSponsors[category]) return null;

    return (
      <div className={styles.row}>
        {groupedSponsors[category].map((sponsor) => (
          <div key={sponsor.id} className={styles.card}>
            <img
              src={`${sponsor.image}`}
              alt={sponsor.name}
              className={styles.logo}
            />
            

            {sponsor.subtitle && (
              <p className={styles.logoTitle}>{sponsor.subtitle}</p>
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className={styles.starBg}>
      <div id="stars" />
      <div id="stars2" />
      <div id="stars3" />

      <div className={styles.content}>
        {/* <div className={styles.card}>
                {renderRow("title")}
                {renderRow("associate_title")}
                {renderRow("powered_by")}
                {renderRow("experience")}
                {renderRow("upi")}
                {renderRow("platinum")}
                {renderRow("gold")}
               
                </div> */}

        <div className={styles.row}>
          <div className={styles.card}>
            <img
              src="https://techfest.org/media/sponsors/MMC_Logo.png"
              alt="Marsh McLennan"
              className={styles.logoMMC}
            />
            <p className={styles.label}>Title Sponsor</p>
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.card}>
            <img
              src="https://techfest.org/media/sponsors/Always_Forward_NEW_R1-01.jpg"
              alt="NPCI"
              className={styles.logo}
            />
            <p className={styles.label}>Associate Title</p>
          </div>

          <div className={styles.card}>
            <img
              src="https://techfest.org/media/sponsors/IDFC_First_Bank.png"
              alt="IDFC First Bank"
              className={styles.logo}
            />
            <p className={styles.label}>Powered By</p>
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.card}>
            <img
              src="https://techfest.org/media/sponsors/visava_vS3YaLi.e3b31916980648a9ba18.png"
              alt="Visava"
              className={styles.logo}
            />
            <p className={styles.label}>Experience Partner</p>
          </div>

          <div className={styles.card}>
            <img
              src="https://techfest.org/media/sponsors/JioFinance.jpg"
              alt="Jio Financial Services"
              className={styles.logo}
            />
            <p className={styles.label}>UPI Partner</p>
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.card}>
            <img
              src="https://techfest.org/media/sponsors/plat.jpeg"
              alt="L&T"
              className={styles.logo}
            />
            <p className={styles.label}>Platinum Sponsor</p>
          </div>

          <div className={styles.card}>
            <img
              src="https://techfest.org/media/sponsors/Blix_eIp1zkU.png"
              alt="Blix"
              className={styles.logo}
            />
            <p className={styles.label}>Gold Sponsor</p>
          </div>
        </div>

        <div className={styles.card}>
          <AnimatedHeading text="INTERNATIONAL SUMMIT" />
          {renderRow("international_summit")}
        </div>

        <div className={styles.card}>
          <AnimatedHeading text="Food & Beverages Partners" />
          {renderRow("fnb_partner")}
        </div>

        <div className={styles.card}>
          <AnimatedHeading text="International Edufair" />
          {renderRow("edufair")}
        </div>

        <div className={styles.card}>
          <AnimatedHeading text="International Technoholix" />
          {renderRow("technoholix")}
          {/* <div className={styles.card}> */}
        </div>

        <div className={styles.card}>
          <AnimatedHeading text="Auto Expo" />
          {renderRow("auto_expo")}
        </div>

        <div className={styles.card}>
          <AnimatedHeading text="Competition Partners" />
          {renderRow("competition_partner")}
        </div>

        <div className={styles.card}>
          <AnimatedHeading text="TechExpo Partners" />
          {renderRow("techexpo_partner")}
        </div>

        <div className={styles.card}>
          <AnimatedHeading text="Media Partners" />
          {renderRow("other")}
        </div>
      </div>
    </div>
  );
};

export default Sponsors;
