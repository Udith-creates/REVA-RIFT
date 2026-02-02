import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { UserAuth } from "../../../context/AuthContext";
import styles from "../WorkRegForm.module.css";
import { toast } from "react-toastify";
import internalVideo from "../../Competitions/assets/internalBg.mp4";

const ComboWorkRegForm = () => {
  axios.defaults.xsrfCookieName = "csrftoken";
  axios.defaults.xsrfHeaderName = "X-CSRFToken";

  const { comboName } = useParams(); // name from URL
  const navigate = useNavigate();
  const { user } = UserAuth();

  const [comboData, setComboData] = useState(null);
  const [registering, setRegistering] = useState(false);
  const [paymentLink, setPaymentLink] = useState("");

  const [formData, setFormData] = useState({
    combo: comboName, // directly send combo name
    name: user ? user.displayName : "",
    email: user ? user.email : "",
    phoneno: "",
    city: "",
    gender: "",
    country: "",
    pincode: "",
    ca_referral: "",
  });

  useEffect(() => {
    axios
      .get(`https://techfest.org/api/workshops/combos/${comboName}/`)
      .then((res) => {
        setComboData(res.data);
        if (res.data?.paymentLink) setPaymentLink(res.data.paymentLink);
      })
      .catch((err) => console.error("Error fetching combo:", err));
  }, [comboName]);

  const handleChange = async (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === "pincode" && value.length === 6) {
      try {
        const r = await fetch(`https://api.postalpincode.in/pincode/${value}`);
        const d = await r.json();
        if (d[0].Status === "Success") {
          const loc = d[0].PostOffice[0];
          setFormData((p) => ({
            ...p,
            city: loc.District,
            country: loc.Country,
          }));
        }
      } catch {}
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.phoneno.length !== 10)
      return toast.error("Phone must be 10 digits");
    if (formData.pincode.length !== 6)
      return toast.error("Pincode must be 6 digits");

    setRegistering(true);

    // Construct the secret word as per backend logic
    const sexyWord = `${comboName}Combo15Novlolol${formData.email}or19Nov${formData.phoneno}`;

    axios
      .post("https://techfest.org/api/combo_reg/", {
        ...formData,
        sexy_word: sexyWord, // required secret
      })
      .then(() => {
        toast.success("Registered successfully!");
        if (paymentLink) window.open(paymentLink, "_blank");
        navigate(`/workshops/combos/${comboName}`); 
      })
      .catch((err) => {
        toast.error(
          err.response?.data?.error ||
            err.response?.data ||
            "Registration failed"
        );
        setRegistering(false);
      });
  };

  return (
    <div className={styles.formContainer}>
      <video className={styles.bgVideo} autoPlay muted loop>
        <source src={internalVideo} type="video/mp4" />
      </video>
      <div className={styles.bgitis}>
        <div className={styles.overlay}>
          <h1 className={styles.title}>{comboName.toUpperCase()}</h1>
          <p className={styles.subtitle}>Every field is mandatory</p>

          <form onSubmit={handleSubmit} className={styles.form}>
            <input disabled value={user.displayName} className={styles.input} />
            <input
              name="phoneno"
              value={formData.phoneno}
              onChange={handleChange}
              placeholder="Phone No."
              className={styles.input}
              maxLength={10}
              required
            />
            <input disabled value={user.email} className={styles.input} />
            <input
              name="pincode"
              value={formData.pincode}
              onChange={handleChange}
              placeholder="Pincode"
              className={styles.input}
              maxLength={6}
              required
            />
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
              className={styles.input}
            >
              <option value="">Select Gender</option>
              <option value="M">Male</option>
              <option value="F">Female</option>
              <option value="O">Other</option>
            </select>

            <input
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="City"
              className={styles.input}
              required
            />
            <input
              name="country"
              value={formData.country}
              onChange={handleChange}
              placeholder="Country"
              className={styles.input}
            />
            <input
              name="ca_referral"
              value={formData.ca_referral}
              onChange={handleChange}
              placeholder="CA Referral (if any)"
              className={styles.input}
            />

            <button className={styles.submitBtn} disabled={registering}>
              {registering ? "Submitting..." : "Submit"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ComboWorkRegForm;
