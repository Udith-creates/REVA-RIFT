import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { UserAuth } from './../../context/AuthContext';
import styles from "./WorkRegForm.module.css";
import { toast } from 'react-toastify';

import internalVideo from "./../Competitions/assets/internalBg.mp4"

const WorkRegForm = () => {
  axios.defaults.xsrfCookieName = "csrftoken";
  axios.defaults.xsrfHeaderName = "X-CSRFToken";

  const [romeo, setRegsitering] = useState(false);
  const { workName } = useParams();
  const { user } = UserAuth();
  const navigate = useNavigate();

  const [paymentLink, setPaymentLink] = useState("");
  const [formData, setFormData] = useState({
    workshop: workName,
    name: user ? user.displayName : "",
    email: user ? user.email : "",
    phoneno: "",
    city: "",
    gender: "",
    country: "",
    pincode: "",
    ca_referral: "",
    sexy_word: "",
  });

  useEffect(() => {
    axios
      .get(`https://techfest.org/api/workshop/${workName}/`)
      .then((res) => {
        if (res.data?.paymentLink) setPaymentLink(res.data.paymentLink);
      })
      .catch((err) => console.error("Error fetching payment link:", err));
  }, [workName]);

  // const handleChange = (e) => {
  //   const { name, value } = e.target;
  //   setFormData((prevData) => ({
  //     ...prevData,
  //     [name]: value,
  //   }));
  // };
  const handleChange = async (e) => {
  const { name, value } = e.target;
  setFormData((prev) => ({ ...prev, [name]: value }));

  // Auto-fetch location details when pincode is complete
  if (name === "pincode" && value.length === 6) {
    try {
      const res = await fetch(`https://api.postalpincode.in/pincode/${value}`);
      const data = await res.json();

      if (data[0].Status === "Success") {
        const location = data[0].PostOffice[0];
        setFormData((prev) => ({
          ...prev,
          city: location.District,
          state: location.State,
          country: location.Country
        }));
      } else {
        console.warn("No location found for this pincode");
      }
    } catch (err) {
      console.error("Error fetching location", err);
    }
  }
};


  const handleSubmit = (event) => {
    event.preventDefault();

    // Validate phone and pincode length
    if (formData.phoneno.length !== 10 || isNaN(formData.phoneno)) {
      toast.error("Phone number must be exactly 10 digits.");
      return;
    }

    if (formData.pincode.length !== 6 || isNaN(formData.pincode)) {
      toast.error("Pincode must be exactly 6 digits.");
      return;
    }

    setRegsitering(true);
    const sexyWord = `${formData.workshop}15Novlolol${formData.email}or19Nov${formData.phoneno}`;
    const updatedFormData = { ...formData, sexy_word: sexyWord };
    axios
      .post("https://techfest.org/api/workshop_reg/", updatedFormData)
      .then(() => {
        toast.success("Registered successfully!");
        console.log('Redirect URL:', paymentLink);
        window.open(paymentLink, '_blank');
        navigate(`/workshops/${workName}`);
      })
      .catch((error) => {
        console.error("Registration error:", error);
        toast.error("Registration failed. Try again.");
        setRegsitering(false);
      });
  };

  return (
    <div className={styles.formContainer}>
      {/* Background Video */}
      <video className={styles.bgVideo} autoPlay muted loop playsInline>
        <source src={internalVideo} type="video/mp4" />
      </video>
      <div className={styles.bgitis}>
        <div className={styles.overlay}>
          <h1 className={styles.title}>{workName.toUpperCase()}</h1>
          <p className={styles.subtitle}>Every field is mandatory</p>
          <form onSubmit={handleSubmit} className={styles.form}>
            <input type="text" name="name" value={user.displayName} onChange={handleChange} placeholder="Name" required className={styles.input} disabled={!!user} />
            <input type="number" name="phoneno" value={formData.phoneno} onChange={handleChange} placeholder="Phone No." required className={styles.input} pattern="\d{10}" maxLength={10} inputMode="numeric" />  
            <input type="email" name="email" value={user.email} onChange={handleChange} placeholder="Email" required className={styles.input} disabled={!!user} />
            <input type="number" name="pincode" value={formData.pincode} onChange={handleChange} placeholder="Pincode" required className={styles.input} pattern="\d{6}" maxLength={6} inputMode="numeric" />
            <select name="gender" value={formData.gender} onChange={handleChange} required className={styles.input}>
              <option value="">Select Gender</option>
              <option value="M">Male</option>
              <option value="F">Female</option>
              <option value="O">Other</option>
            </select>
            <input type="text" name="city" value={formData.city || ""} onChange={handleChange} placeholder="City" required className={styles.input} />
            {/* <input type="text" name="state" value={formData.state || ""} placeholder="State" className={styles.input} /> */}
            <input type="text" name="country" value={formData.country || ""} placeholder="Country" className={styles.input} />
            <input type="text" name="ca_referral" value={formData.ca_referral} onChange={handleChange} placeholder="CA Referral (if any)" className={styles.input} />

            <button type="submit" disabled={romeo} className={styles.submitBtn}>
              {romeo ? "Submitting..." : "Submit"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default WorkRegForm;
