import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { UserAuth } from "./../../context/AuthContext";
import styles from "./CompiInternal.module.css";
import LeaveTeam from "./reg/LeaveTeam";
import DissolveTeam from "./reg/DissolveTeam";
import leftShutter from "./assets/leftShutter.svg";
import rightShutter from "./assets/rightShutter.svg";
import internalVideo from "./assets/internalBg.mp4";

const CompiInternal = () => {
  const { compiName } = useParams();
  const navigate = useNavigate();
  const { user, googleSignIn } = UserAuth();
  const [compi, setCompi] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("about");
  const [openFAQ, setOpenFAQ] = useState(null);

  const [animating, setAnimating] = useState(false);
  const [displayedTab, setDisplayedTab] = useState("about");
  const [singleLoading, setSingleLoading] = useState(false);

  const handleTabChange = (tab) => {
    if (tab === activeTab) return;
    setAnimating(true);
    setTimeout(() => {
      setDisplayedTab(tab); // change the actual content
    }, 400); // half animation time (close)
    setTimeout(() => {
      setAnimating(false);
      setActiveTab(tab);
    }, 800); // total animation time
  };

  const google_id = user?.email;

  useEffect(() => {
    fetch(`https://techfest.org/api/compi_card/${compiName}/`, {
      headers: google_id ? { "X-Email": google_id } : {},
    })
      // if (!google_id) return;
      // fetch(`https://techfest.org/api/compi_card/${compiName}/`, {
      //   headers: { "X-Email": google_id },
      // })
      .then((res) => res.json())
      .then((data) => {
        setCompi(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch compi details:", err);
        setLoading(false);
      });
  }, [compiName, google_id]);

  // Add this inside CompiInternal component (not inside useEffect)
  const refreshCompi = () => {
    fetch(`https://techfest.org/api/compi_card/${compiName}/`, {
      headers: { "X-Email": google_id },
    })
      .then((res) => res.json())
      .then((data) => {
        setCompi(data);
      })
      .catch((err) => console.error("Refresh failed:", err));
  };

  if (loading) return <div className={styles.loader}>SignIn to Explore</div>;
  if (!compi) return <div className={styles.error}>Competition not found.</div>;

  const handleGoogleSignIn = async () => {
    try {
      await googleSignIn();
    } catch (error) {
      console.error(error);
    }
  };

  // under service---------------------------------------------------------------------------------------
  const renderActionSection = () => {
    if (compi.closed) {
      return (
        <div className={styles.youhave}>
          <div className={styles.closedMsg}>Registration Closed</div>
        </div>
      );
    }

    // for Aeromodelling
    if (compi.name === "Aeromodelling") {
      // not registered yet → show Register button
      if (!compi.is_registered) {
        return (
          <div className={styles.teamOptions}>
            <Link
              to={`/competitions/${compiName}/register`}
              className={styles.regBtn}
            >
              Register
            </Link>
          </div>
        );
      }

      // registered but team not created yet → show create/join team options
      if (compi.is_registered && !compi.team_id) {
        return (
          <div className={styles.teamOptions}>
            <Link
              to={`/competitions/${compiName}/createteam`}
              className={`${styles.teamBtn} ${styles.createBtn}`}
            >
              Create a Team
            </Link>
            <Link
              to={`/competitions/${compiName}/jointeam`}
              className={`${styles.teamBtn} ${styles.joinBtn}`}
            >
              Join a Team
            </Link>
          </div>
        );
      }

      // team created → show team ID, abstract form, and dissolve option
      if (compi.team_id) {
        return (
          <div className={styles.youhave}>
            <p>
              You are successfully registered for Aeromodelling with Team ID:{" "}
              <strong>{compi.team_id}</strong>
            </p>
            <p>
              To complete your participation, please submit your{" "}
              <strong>Abstract</strong> using the form below:
            </p>
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSeNL1mDrEhqpHmVirpszfrNNZKWu5X5bhOoaGSEoBGhaQ73Jw/viewform?usp=publish-editor"
              target="_blank"
              rel="noreferrer"
              className={styles.regBtn}
            >
              Submit Abstract
            </a>
            <br />
            <Link
              to={`/competitions/${compiName}/dissolveteam`}
              className={styles.regBtn}
            >
              Dissolve Team
            </Link>
          </div>
        );
      }
    }
    // for Aeromodelling

    // for Blixathon
    if (compi.name === "Blixathon") {
      if (!compi.is_registered) {
        return (
          <div className={styles.teamOptions}>
            <Link
              to={`/competitions/${compiName}/register`}
              className={styles.regBtn}
            >
              Register
            </Link>
          </div>
        );
      } else {
        return (
          <div className={styles.youhave}>
            <p>
              You are registered for Blixathon. To complete your registration,
              it is **mandatory** to fill out the following form:
            </p>
            <a
              href="https://forms.zohopublic.in/blixeducation1/form/RegistrationCurrent/formperma/vGRNsxLztlo8ck2K_9ZsUQWQb_ouhKAnuO2zpJKgK7w"
              target="_blank"
              rel="noreferrer"
              className={styles.regBtn}
            >
              FORM
            </a>
          </div>
        );
      }
    }
    // for Blixathon

    // for Roboracer
    if (compi.name === "Roboracer") {
      if (!compi.is_registered) {
        return (
          <div className={styles.teamOptions}>
            <Link
              to={`/competitions/${compiName}/register`}
              className={styles.regBtn}
            >
              Register
            </Link>
          </div>
        );
      } else {
        window.location.href = "https://roboracer.ai/events";
        return null;
      }
    }
    // for Roboracer

    if (!user) {
      return (
        <button className={styles.regBtn} onClick={handleGoogleSignIn}>
          Login to Register
        </button>
      );
    }

    if (compi.is_team_registered) {
      return (
        <div className={styles.youhave}>
          You have successfully registered with <strong>{user.email}</strong>
          <br />
          Your Team ID is: <strong>{compi.team_id}</strong>
          <br />
          <Link
            to={`/competitions/${compiName}/dissolveteam`}
            className={styles.regBtn}
          >
            Dissolve Team
          </Link>
        </div>
      );
    }

    // // Single participant compi handling
    // if (compi.max_team_length === 1) {
    //   if (!compi.is_registered) {
    //     return (
    //       <div className={styles.teamOptions}>
    //         <Link
    //           to={`/competitions/${compiName}/register`}
    //           className={styles.regBtn}
    //         >
    //           Register
    //         </Link>
    //       </div>
    //     );
    //   } else {
    //     return (
    //       <div className={styles.youhave}>
    //         You have successfully registered with <strong>{user.email}</strong>
    //         {/* <br />
    //         Your Participant ID is: <strong>{compi.team_id}</strong> */}
    //       </div>
    //     );
    //   }
    // }

    // Single participant compi handling
    if (compi.max_team_length === 1) {
      if (!compi.is_registered) {
        return (
          <div className={styles.teamOptions}>
            <Link
              to={`/competitions/${compiName}/register`}
              className={styles.regBtn}
            >
              Register
            </Link>
          </div>
        );
      } else {
        return (
          <div className={styles.youhave}>
            <p>
              You have registered with <strong>{user.email}</strong>
            </p>
            {!compi.team_id ? (
              <button
                className={styles.regBtn}
                disabled={singleLoading}
                onClick={() => {
                  setSingleLoading(true);
                  navigate(`/competitions/${compiName}/singleparti`);
                }}
              >
                {singleLoading ? "Completing..." : "Complete Registration"}
              </button>
            ) : (
              <p>
                Your Participant ID is: <strong>{compi.team_id}</strong>
              </p>
            )}
          </div>
        );
      }
    }

    // Team competitions
    if (compi.max_team_length > 1) {
      if (!compi.is_registered) {
        // Step 1: Register first
        return (
          <div className={styles.teamOptions}>
            <Link
              to={`/competitions/${compiName}/register`}
              className={styles.regBtn}
            >
              Register
            </Link>
          </div>
        );
      } else {
        // Step 2: After registration, show create/join team
        return (
          // <div className={styles.teamOptions}>
          //   <Link to={`/competitions/${compiName}/createteam`}>
          //     Create a Team
          //   </Link>
          //   <br />
          //   <Link to={`/competitions/${compiName}/jointeam`}>Join a Team</Link>
          // </div>
          <div className={styles.teamOptions}>
            <Link
              to={`/competitions/${compiName}/createteam`}
              className={`${styles.teamBtn} ${styles.createBtn}`}
            >
              Create a Team
            </Link>
            <Link
              to={`/competitions/${compiName}/jointeam`}
              className={`${styles.teamBtn} ${styles.joinBtn}`}
            >
              Join a Team
            </Link>
          </div>
        );
      }
    }

    return null;
  };
  // under service----------------------------------------------------------------

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "about":
        return compi.about;
      case "structure":
        return compi.structure;
      case "timeline":
        return compi.timeline;
      case "rules":
        return compi.rules;
      case "contact":
        return compi.contact;
      case "faqs":
        return (
          <div className={styles.faqSection}>
            {compi.faqs && compi.faqs.length > 0 ? (
              compi.faqs.map((faq, index) => (
                <div
                  key={index}
                  className={`${styles.faqItem} ${
                    openFAQ === index ? styles.open : ""
                  }`}
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className={styles.faqQuestion}
                  >
                    <span>{faq.question}</span>
                    <span className={styles.symbol}>
                      {openFAQ === index ? "−" : "+"}
                    </span>
                  </button>
                  <div className={styles.faqAnswer}>
                    <p>{faq.answer}</p>
                  </div>
                </div>
              ))
            ) : (
              <p>No FAQs added yet.</p>
            )}
          </div>
        );
      // case "faqs":
      //   return (
      //     <div className={styles.faqSection}>
      //       {compi.faqs && compi.faqs.length > 0 ? (
      //         compi.faqs.map((faq, index) => (
      //           <div key={index}>
      //             <button
      //               onClick={() => toggleFAQ(index)}
      //               className={styles.faqQuestion}
      //             >
      //               <span>{faq.question}</span>
      //               <span>{openFAQ === index ? "-" : "+"}</span>
      //             </button>
      //             {openFAQ === index && (
      //               <p className={styles.faqAnswer}>{faq.answer}</p>
      //             )}
      //           </div>
      //         ))
      //       ) : (
      //         <p>No FAQs added yet.</p>
      //       )}
      //     </div>
      //   );
      default:
        return "";
    }
  };

  if (loading) return <div className={styles.loader}>Loading...</div>;
  if (!compi) return <div className={styles.error}>Competition not found.</div>;

  return (
    <div className={styles.compiIntContainer}>
      {/* Background Video */}
      <video className={styles.bgVideo} autoPlay muted loop playsInline>
        <source src={internalVideo} type="video/mp4" />
      </video>

      <div className={styles.wrapper}>
        <div className={styles.leftPanel}>
          {/* <div>
            <img
              className={styles.mainImg}
              src={`https://techfest.org${compi.compiImg}`}
              alt={`${compi.name} banner`}
            />
          </div> */}
          <div className={styles.flipCard}>
            <div className={styles.flipCardInner}>
              <div className={styles.flipCardFront}>
                <img
                  className={styles.mainImg}
                  src={`https://techfest.org${compi.compiImg}`}
                  alt={`${compi.name} banner`}
                />
              </div>
              <div className={styles.flipCardBack}>
                <span>{compi.tag}</span>
              </div>
            </div>
          </div>

          <div className={styles.desc}>
            {renderActionSection()}
            {compi.probStatement && (
              <a
                className={styles.downloadBtn}
                href={`https://techfest.org${compi.probStatement}`}
                target="_blank"
                rel="noreferrer"
              >
                PS
              </a>
            )}

            {compi.WAlink && (
              <a
                className={styles.whatsappBtn}
                href={compi.WAlink}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
            )}
          </div>
        </div>

        <div className={styles.rightPanel}>
          {/* <div className={styles.customBox}>
            <img src={leftShutter} className={styles.leftShutter} alt="" />
            <div className={styles.content}>{renderTabContent()}</div>
            <img src={rightShutter} className={styles.rightShutter} alt="" />
          </div> */}
          <div className={styles.header}>
            <div className={styles.name}>{compi.name}</div>
            <div className={styles.sponsor}>
              <a href={compi.sponsorLink} target="blank">
                <img
                  className={styles.sponsorImg}
                  src={`https://techfest.org${compi.sponsorImg}`}
                  alt=""
                />
              </a>
            </div>
          </div>
          {/* <div className={styles.customBoxWrapper}>
            <img src={leftShutter} className={styles.leftShutter} alt="" />
            <img src={rightShutter} className={styles.rightShutter} alt="" />
            <div className={styles.customBox}>
              <div className={styles.content}>{renderTabContent()}</div>
            </div>
          </div> */}
          <div
            className={`${styles.customBoxWrapper} ${
              animating ? styles.animating : ""
            }`}
          >
            {/* <div className={styles.bgLeft}></div>
            <div className={styles.bgRight}></div> */}
            <img src={leftShutter} className={styles.leftShutter} alt="" />
            <img src={rightShutter} className={styles.rightShutter} alt="" />
            <div className={styles.customBox}>
              <div className={styles.content}>
                {renderTabContent(displayedTab)}
              </div>
            </div>
          </div>
          {/* <div className={`${styles.customBoxWrapper} ${animating ? styles.animating : ""}`}>
            <img src={leftShutter} className={styles.leftShutter} alt="" />
            <img src={rightShutter} className={styles.rightShutter} alt="" />
            <div className={styles.customBox}>
              <div className={styles.content}>{renderTabContent(displayedTab)}</div>
            </div>
          </div> */}

          <div className={styles.tabMenu}>
            {["about", "structure", "timeline", "rules", "contact", "faqs"].map(
              (tab) => (
                // <button
                //   key={tab}
                //   className={`${styles.tabButton} ${
                //     activeTab === tab ? styles.active : ""
                //   }`}
                //   onClick={() => setActiveTab(tab)}
                // >
                //   {tab.charAt(0).toUpperCase() + tab.slice(1)}
                // </button>
                <button
                  key={tab}
                  className={`${styles.tabButton} ${
                    activeTab === tab ? styles.active : ""
                  }`}
                  onClick={() => handleTabChange(tab)}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              )
            )}
          </div>
        </div>
      </div>
      {/* <button
        className={styles.backBtn}
        onClick={() => navigate("/competitions")}
      >
        ← Back to Competitions
      </button> */}
    </div>
  );
};

export default CompiInternal;
