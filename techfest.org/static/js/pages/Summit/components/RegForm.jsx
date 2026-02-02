import React, { useState, useEffect } from "react";
import axios from "axios";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import styles from "./RegForm.module.css";

const SummitRegister = () => {
  const [formData, setFormData] = useState({
    phoneno: "",
    name: "",
    email: "",
    position: "",
    company: "",
    college: "",
    city: "",
  });

  const [isEmailLoaded, setIsEmailLoaded] = useState(false);

  useEffect(() => {
    const auth = getAuth();
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setFormData((prev) => ({ ...prev, email: user.email }));
        setIsEmailLoaded(true);
      } else {
        setIsEmailLoaded(false);
      }
    });
    return () => unsubscribe();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email) {
      alert("Please sign in first.");
      return;
    }
    try {
      await axios.post("https://techfest.org/api/summitReg/", formData);
      alert("Registration successful!");
      window.open("https://konfhub.com/summit25", "_blank"); // open payment link
      window.location.href = "/summit"; // redirect old page
    } catch (error) {
      console.error("Registration error:", error.response?.data);
      alert(
        error.response?.data?.error || "Registration failed. Please try again."
      );
    }
  };

  const fields = [
    { label: "Name", name: "name", required: true },
    { label: "Mobile no.", name: "phoneno", required: true },
    { label: "Email id", name: "email", required: true },
    { label: "Position (Optional)", name: "position" },
    { label: "Company (Optional)", name: "company" },
    { label: "College (Optional)", name: "college" },
    { label: "City (Optional)", name: "city" },
  ];

  return (
    <div className={styles.summitRegisterContainer}>
      <h2 className={styles.registerTitle}>REGISTER NOW</h2>
      <form onSubmit={handleSubmit} className={styles.registerForm}>
        {fields.map((field) => (
          <div key={field.name} className={styles.inputRow}>
            <label htmlFor={field.name}>{field.label}:</label>
            <div className={styles.inputBox}>
              <input
                type={field.name === "email" ? "email" : "text"}
                id={field.name}
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                required={field.required || false}
                disabled={field.name === "email"} // email autofilled
              />
            </div>
          </div>
        ))}

        <button
          type="submit"
          className={styles.btnRegister}
          disabled={!isEmailLoaded}
        >
          {isEmailLoaded ? "REGISTER & PAY" : "Loading..."}
        </button>
      </form>
    </div>
  );
};

export default SummitRegister;
