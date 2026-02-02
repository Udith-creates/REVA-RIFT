import React, { useState, useEffect } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import { FiUser, FiUsers } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import styles from "./Accomodation.module.css";
import AnimatedHeading from "../../components/AnimatedHeading/AnimatedHeading";
import det1 from "./assets/det1.png";
import det2 from "./assets/det2.png";
import det3 from "./assets/det3.png";
import landingBg from "./assets/landingAcco.png";
import Perks from "./components/Perks";
import { UserAuth } from "../../context/AuthContext";
import { faqData } from "./components/faqData";
import partner from "./assets/partner.png";
import skincarepartner from "./assets/skincarepartner.png";
import Timer from "./components/Timer";
import styled from "styled-components";
import leftShutter from "./assets/leftShutter.svg";
import rightShutter from "./assets/rightShutter.svg";
import hospitalitypartner from "./assets/hospitalitypartner.png";
import calender from "./assets/calender.png";
import AccoTimer from "./components/AccoTimer";


// Booking Choice Modal
const BookingChoiceModal = ({ onClose, onSelect }) => (
  <motion.div
    className={styles.overlayModal}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
  >
    <motion.div
      className={styles.choiceBox}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <h2 className={styles.modalTitle}>Choose Booking Type</h2>
      <div className={styles.choiceOptions}>
        <motion.div
          className={styles.option}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onSelect("individual")}
        >
          <FiUser size={32} />
          <p>Individual Booking</p>
        </motion.div>

        <motion.div
          className={styles.option}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onSelect("group")}
        >
          <FiUsers size={32} />
          <p>Group Booking</p>
        </motion.div>
      </div>
      <button className={styles.closeBtn} onClick={onClose}>
        ❌
      </button>
    </motion.div>
  </motion.div>
);

// Booking Form Modal
const BookingFormModal = ({ type, email, onClose }) => {
  const [formData, setFormData] = useState({
    email: email || "",
    name: "",
    phone: "",
    gender: "",
    no_of_male: "",
    no_of_female: "",
    interested_in: [],
  });

  const [statusMsg, setStatusMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleMultiSelect = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setFormData({
        ...formData,
        interested_in: [...formData.interested_in, value],
      });
    } else {
      setFormData({
        ...formData,
        interested_in: formData.interested_in.filter((item) => item !== value),
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);

    let payload = { ...formData };

    payload.reason_of_attending = [...formData.interested_in];

    delete payload.interested_in;

    if (type === "individual") {
      delete payload.no_of_male;
      delete payload.no_of_female;
    } else {
      delete payload.gender;
    }

    try {
      const res = await axios.post(
        "https://techfest.org/api/post_acco_reg/",
        payload
      );
      if (res.status === 201) {
        setStatusMsg("Your interest has been recorded successfully!");
        setTimeout(() => {
          onClose();   // CLOSE MODAL & RETURN TO LANDING PAGE
        }, 1200);
      }
    } catch (err) {
      setStatusMsg(
        "❌ " + (err.response?.data?.error || "Something went wrong")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      className={styles.overlayModal}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className={styles.modalGlass}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <button className={styles.closeBtn} onClick={onClose}>
          ❌
        </button>

        <h2>
          {type === "individual" ? "Individual Booking" : "Group Booking"}
        </h2>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            value={formData.email}
            name="email"
            readOnly
            className={styles.input}
          />

          <input
            type="text"
            name="name"
            placeholder="Name"
            onChange={handleChange}
            required
            className={styles.input}
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone"
            onChange={handleChange}
            required
            className={styles.input}
          />

          {type === "individual" && (
            <select
              name="gender"
              onChange={handleChange}
              required
              className={styles.input}
            >
              <option value="">Select Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          )}

          {type === "group" && (
            <>
              <input
                type="number"
                name="no_of_male"
                placeholder="No. of Males"
                onChange={handleChange}
                required
                className={styles.input}
              />
              <input
                type="number"
                name="no_of_female"
                placeholder="No. of Females"
                onChange={handleChange}
                required
                className={styles.input}
              />
            </>
          )}

          {/* -------- NEW FIELDS START -------- */}

          <label className={styles.label}>Reason of Attending:</label>
          <div className={styles.multiSelectContainer}>
            {[
              "Competitions",
              "Workshops",
              "College Ambassador",
              "RESCON",
              "TW MUN",
              "SUMMIT",
              "INTERNATIONAL AI CONFERENCE",
              "JUST ATTENDING",
            ].map((item) => (
              <label key={item} className={styles.multiOption}>
                <input
                  type="checkbox"
                  value={item}
                  onChange={handleMultiSelect}
                />
                {item}
              </label>
            ))}
          </div>

          {/* -------- NEW FIELDS END -------- */}

          <button type="submit" className={styles.submitBtn} disabled={loading}>
            {loading ? "Submitting..." : "Submit"}
          </button>
        </form>

        {statusMsg && <p className={styles.status}>{statusMsg}</p>}
      </motion.div>
    </motion.div>
  );
};

// pre reg
const PreRegModal = ({ email, onClose, setIsPreregistered }) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "https://techfest.org/api/acco_prereg/",
        { name, phone },
        { headers: { "X-Email": email } }
      );
      if (res.status === 201) {
        setStatus("Interest form filled successfully!");
        setIsPreregistered(true);
        setTimeout(() => {
          onClose();
        }, 1000);
      } else {
        setStatus("Already the filled with this email.");
      }
    } catch (err) {
      setStatus("Error: Could not complete form.");
    }
  };

  return (
    <div className={styles.overlayModal}>
      <div className={styles.modal}>
        <button className={styles.closeBtn} onClick={onClose}>
          ❌
        </button>
        <h2>Pre-Register</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" value={email} readOnly className={styles.input} />
          <input
            type="text"
            placeholder="Enter your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className={styles.input}
          />
          <input
            type="tel"
            placeholder="Enter your Contact Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            className={styles.input}
          />
        </form>
        {status && <p className={styles.status}>{status}</p>}
      </div>
    </div>
  );
};

const PostAcco = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [blur, setBlur] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [isPreregistered, setIsPreregistered] = useState(false);
  const [showChoiceModal, setShowChoiceModal] = useState(false);
  const [bookingType, setBookingType] = useState(null);
  const [isBooked, setIsBooked] = useState(false);
  const [tfid, setTfid] = useState(null);
  const [paymentDone, setPaymentDone] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 480);

  const { googleSignIn, user } = UserAuth();
  const email = user?.email;

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 480);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!user) return;

    const checkPostAcco = async () => {
      try {
        const res = await axios.get(
          "https://techfest.org/api/check_post_acco/",
          {
            headers: { "X-Email": user.email },
          }
        );

        if (res.data.status === "Registered") {
          setIsBooked(true);
        }
      } catch (err) {
        console.log("Check post acco error:", err);
      }
    };

    checkPostAcco();
  }, [user]);

  const handleBookNowClick = async () => {
    if (!user) {
      try {
        await googleSignIn();
      } catch (err) {
        console.log("Google Sign-In Error:", err);
      }
    } else {
      setShowChoiceModal(true);
    }
  };

  const MobileCarousel = ({ images }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    useEffect(() => {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
      }, 3000);
      return () => clearInterval(interval);
    }, [images.length]);

    return (
      <div className={styles.mobileCarousel}>
        <div
          className={styles.carouselTrack}
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {images.map((img, index) => (
            <div key={index} className={styles.carouselItem}>
              <img src={img} alt={`Slide ${index}`} />
            </div>
          ))}
        </div>
        <div className={styles.dots}>
          {images.map((_, i) => (
            <span
              key={i}
              className={`${styles.dot} ${i === currentIndex ? styles.activeDot : ""
                }`}
              onClick={() => setCurrentIndex(i)}
            />
          ))}
        </div>
      </div>
    );
  };

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxBlur = 1;
      const blurValue = Math.min(scrollY / 80, maxBlur);
      setBlur(blurValue);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (showChoiceModal || bookingType || showModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showChoiceModal, bookingType, showModal]);

  return (
    <>
      <section className={styles.landingAcco}>
        <div
          className={styles.bgImage}
          style={{
            backgroundImage: `url(${landingBg})`,
            filter: `blur(${blur}px)`,
          }}
        ></div>

        <div className={styles.overlay}>
          {/* <Timer className={styles.timer} /> */}

          {/* <div className={styles.timer}>
            <AccoTimer />
          </div> */}

          {/* <img src={partner} alt="" className={styles.landinghospipartner} /> */}
          {/* <h1>BOOK YOUR STAY</h1>
          <h3>Inside IIT Bombay Campus</h3> */}
          {!isMobile ? (
<>
<h1>ACCOMMODATION</h1>
          <p style={{fontSize: "18px", marginBottom: "10px"}}><strong>Accommodations are FULL.</strong> We'll get back soon</p>
          <div className={styles.landingSplit}>
            <div className={styles.rightSplit}>
              <h1>Book your Hotel</h1>
              <div style={{width: "50%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center"}}>
            <a href="https://bit.ly/3KqfTAa" style={{display: "flex", justifyContent: "center"}}>
              <img
                src={hospitalitypartner}
                alt="bag2bag"
                style={{width: "100%"}}
              />
            </a>
            <p>Official Hospitality Partner</p>
            <p style={{textAlign: "left", fontSize: "18px"}}>Use following coupon codes to get a discount:<br />
            TECHFEST - for Overnight Stay<br />
              TECHVIBES - for Hourly Stay
              </p>
          </div>
          </div>
          <div style={{borderLeft: "3px solid white", height: "380px"}}></div>
          <div className={styles.rightSplit}>
              <h1>Accommodation by Techfest</h1>
              <p style={{width: "70%", textAlign: "left", marginTop: "20px"}}>
            <strong>Note:</strong> Due to overwhelming demand, accommodation may
            be arranged either on campus or at an official partner hotel,
            depending on availability. Rest assured, we will do our best to
            house your group members together.
          </p>
          <br />
          <p>
            Fill this form to get notified as soon as more seats are made
            available:
          </p>

          {/* Registration */}
          {isBooked ? (
            <>
              <button className={styles.preregBtn} disabled>
                You will get notified.
              </button>
            </>
          ) : (
            <>
              <button className={styles.preregBtn} onClick={handleBookNowClick}>
                Fill Interest
              </button>
            </>
          )}

          </div>
          </div></>
          ) : (
            <>
            <h1>ACCOMMODATION</h1>
              <div className={styles.landingSplit}>
            <div className={styles.rightSplit}>
              <h1>Book your Hotel</h1>
              <div style={{width: "50%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center"}}>
            <a href="https://bit.ly/3KqfTAa" style={{display: "flex", justifyContent: "center"}}>
              <img
                src={hospitalitypartner}
                alt="bag2bag"
                style={{width: "100%"}}
              />
            </a>
            <p style={{textAlign: "left", fontSize: "12px"}}>Official Hospitality Partner</p>
            <p style={{textAlign: "left", fontSize: "14px", width: "150%"}}>Use following coupon codes to get a discount:<br />
            TECHFEST - for Overnight Stay<br />
              TECHVIBES - for Hourly Stay
              </p>
          </div>
          </div>
          <div style={{borderBottom: "3px solid white", width: "380px"}}></div>
          <div className={styles.rightSplit}>
              <h1>Accommodation by Techfest</h1>
              <p style={{width: "90%", textAlign: "left", marginTop: "10px", fontSize: "15px"}}>
            <strong>Note:</strong> Due to overwhelming demand, accommodation may
            be arranged either on campus or at an official partner hotel,
            depending on availability. We will do our best to
            house your group members together.
          </p>
          <br />
          <p style={{fontSize: "12px", padding: 0, textAlign: "left", width: "90%", translate: "0 -1rem"}}>
            Fill this form to get notified as soon as more seats are made
            available:
          </p>

          {/* Registration */}
          {isBooked ? (
            <>
              <button className={styles.preregBtn} disabled style={{translate: "0 -1rem"}}>
                You will get notified.
              </button>
            </>
          ) : (
            <>
              <button className={styles.preregBtn} onClick={handleBookNowClick} style={{translate: "0 -1rem"}}>
                Fill Interest
              </button>
            </>
          )}

          </div>
          </div>
            </>
          )}
        </div>

        <div className={styles.scrollDown}>
          <span></span>
          <span></span>
          <p>Scroll to know more</p>
        </div>
      </section>

      {/* Pre-reg */}
      {showModal && email && (
        <PreRegModal
          email={email}
          onClose={() => setShowModal(false)}
          setIsPreregistered={setIsPreregistered}
        />
      )}

      {/* Registration */}
      {showChoiceModal && !bookingType && (
        <BookingChoiceModal
          onClose={() => setShowChoiceModal(false)}
          onSelect={(type) => setBookingType(type)}
        />
      )}
      {bookingType && email && (
        <BookingFormModal
          type={bookingType}
          email={email}
          onClose={() => {
            setBookingType(null);
            setShowChoiceModal(false);
          }}
          setIsBooked={setIsBooked}
          setTfid={setTfid}
        />
      )}

      <div id="scrollTarget"></div>

      <div className={styles.accommodationContainer}>
        <AnimatedHeading text="General Details" />
        <div className={styles.genDet}>
          <div className={styles.desktopImages}>
            {[det1, det2, det3].map((img, index) => (
              <motion.img
                key={index}
                src={img}
                alt={`Detail ${index + 1}`}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.2,
                  ease: "easeOut",
                }}
                className={styles.genImg}
              />
            ))}
          </div>
          <MobileCarousel images={[det1, det2, det3]} />
        </div>

        <div className={styles.calendarWrapper}>
          <img src={calender} alt="Calendar" className={styles.calender} />

          {/* Clickable hotspot */}
          <div
            className={styles.bookNowHotspot}
            onClick={() => {
              const target = document.getElementById("scrollTarget");

              if (target) {
                const targetTop =
                  target.getBoundingClientRect().top + window.pageYOffset;

                window.scrollTo({
                  top: targetTop + window.innerHeight * -0.999,
                  behavior: "smooth",
                });
              }
            }}
          ></div>
        </div>

        <AnimatedHeading text="Perks & Benefits" />

        <Perks />

        <AnimatedHeading text="glimpses of techfest 2024" />
        <iframe className={styles.videoPlayer}
          width="560"
          height="315"
          src="https://www.youtube.com/embed/WkAMa9l2Bxk?si=Z-WvTdHJpyrRGodc"
          title="YouTube video player"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        ></iframe>

        <AnimatedHeading text="Partners" />
        <div className={styles.partners}>
          <div className={styles.partner}>
            <a href="https://bag2bag.in/">
              <img
                src={hospitalitypartner}
                alt=""
                className={styles.hospipartner}
              />
            </a>
            <p>Official Hospitality Partner</p>
          </div>
          <div className={styles.partner}>
            <a href="https://plumgoodness.com/">
              <img
                src={skincarepartner}
                alt=""
                className={styles.hospipartner}
              />
            </a>
            <p>Official Skin Care Partner</p>
          </div>
        </div>
        <AnimatedHeading text="Frequently Asked Questions" />
        <div className={styles.faqs}>
          {faqData.map((faq, index) => (
            <div
              key={index}
              className={`${styles.faqItem} ${openIndex === index ? styles.open : ""
                }`}
            >
              <div className={styles.faqTitle} onClick={() => toggleFAQ(index)}>
                {faq.title}
                <span className={styles.icon}>
                  {openIndex === index ? <FiChevronUp /> : <FiChevronDown />}
                </span>
              </div>
              <div
                className={styles.faqContent}
                style={{ maxHeight: openIndex === index ? "500px" : "0px" }}
              >
                <div className={styles.faqInner}>{faq.content}</div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.contact}>
          <span>
            Manish Chahar
            <br />
            <a href="tel:+919772790419">+91 9772790419</a>
            manish@techfest.org
          </span>
        </div>
      </div>
    </>
  );
};

export default PostAcco;

const AboutUsTitle = styled.h1`
  position: absolute;
  top: 3px;
  font-size: 40px;
  font-weight: 700;
  color: #fff;
  text-align: center;

  // text-shadow: 0 0 7.7px #fff;

  z-index: 10;

  @media (max-width: 768px) {
    font-size: 30px;
    top: 0.5rem;
  }

  @media (max-width: 480px) {
    font-size: 20px;
    // top: 1rem;
  }
`;

const AboutUsContent = styled.span`
  position: absolute;
  font-size: 28px;
  color: #fff;
  margin-top: 3rem;
  line-height: 97%;
  width: 60vw;
  text-align: center;

  @media (max-width: 1024px) {
    font-size: 24px;
    margin-top: 0;
    top: 6rem;
  }

  @media (max-width: 768px) {
    font-size: 18px;
    margin-top: 0;
    top: 5rem;
  }

  @media (max-width: 480px) {
    font-size: 14px;
    margin-top: 0;
    top: 4rem;
  }
`;
