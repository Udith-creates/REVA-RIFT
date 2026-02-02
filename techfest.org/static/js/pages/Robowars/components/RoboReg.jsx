import React, { useState, useLayoutEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { UserAuth } from "./../../../context/AuthContext.js";
import styles from "./RoboReg.module.css";
import { toast } from "react-toastify";

const RoboReg = () => {
  axios.defaults.xsrfCookieName = "csrftoken";
  axios.defaults.xsrfHeaderName = "X-CSRFToken";

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [romeo, setRegistering] = useState(false);
  const [isNext, setIsNext] = useState(false);
  const { catName } = useParams();
  const { user } = UserAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    category: catName,
    team_name: "",
    country: "",
    college: "",
    team_leader_name: user.displayName,
    team_leader_email: user.email,
    team_leader_phone: "",
    parti1_name: "",
    parti1_email: "",
    parti1_phone: "",
    parti2_name: "",
    parti2_email: "",
    parti2_phone: "",
    parti3_name: "",
    parti3_email: "",
    parti3_phone: "",
    parti4_name: "",
    parti4_email: "",
    parti4_phone: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // const handleSubmit = (event) => {
  //   setRegistering(true);
  //   event.preventDefault();
  //   axios
  //     .post("https://techfest.org/api/robowars_reg/", formData)
  //     .then(() => {
  //       toast.success("Registered Successfully!");
  //       navigate(`/robowars`);
  //     })
  //     .catch((error) => {
  //       console.error("Error:", error);
  //       setRegistering(false);
  //     });
  // };
  const handleSubmit = async (event) => {
    event.preventDefault();
    setRegistering(true);

    try {
      const response = await axios.post(
        "https://techfest.org/api/robowars_reg/",
        formData
      );

      if (response.status === 200 || response.status === 201) {
        toast.success("Registered Successfully!");
        navigate(`/robowars`);
      } else {
        toast.error("Registration failed! Please try again.");
        console.error("Unexpected response:", response);
      }
    } catch (error) {
      console.error("Registration error:", error.response || error);
      toast.error(
        error.response?.data?.message ||
          "Something went wrong while registering. Please try again!"
      );
    } finally {
      setRegistering(false);
    }
  };

  return (
    <div className={styles.compiReg}>
      <div className={styles.regFormF}>
        <form
          onSubmit={handleSubmit}
          autoComplete="off"
          className={styles.cyberForm}
        >
          {isNext ? (
            <div className={styles.regFormContainer}>
              {["1", "2", "3", "4"].map((num) => (
                <React.Fragment key={num}>
                  <div className={styles.inputWrapper}>
                    <label className={styles.formLabel}>
                      Name of Participant {parseInt(num) + 1}
                    </label>
                    <input
                      type="text"
                      name={`parti${num}_name`}
                      value={formData[`parti${num}_name`]}
                      onChange={handleChange}
                      className={styles.formInput}
                      autoComplete="off"
                    />
                  </div>
                  <div className={styles.inputWrapper}>
                    <label className={styles.formLabel}>
                      Email of Participant {parseInt(num) + 1}
                    </label>
                    <input
                      type="text"
                      name={`parti${num}_email`}
                      value={formData[`parti${num}_email`]}
                      onChange={handleChange}
                      className={styles.formInput}
                      autoComplete="off"
                    />
                  </div>
                  <div className={styles.inputWrapper}>
                    <label className={styles.formLabel}>
                      Contact of Participant {parseInt(num) + 1}
                    </label>
                    <input
                      type="number"
                      name={`parti${num}_phone`}
                      value={formData[`parti${num}_phone`]}
                      onChange={handleChange}
                      className={styles.formInput}
                      autoComplete="off"
                    />
                  </div>
                </React.Fragment>
              ))}
              <div>
                {romeo ? (
                  <button type="submit" className={styles.formSubmit} disabled>
                    Submitting...
                  </button>
                ) : (
                  <button type="submit" className={styles.formSubmit}>
                    Submit
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className={styles.regFormContainer}>
              <div className={styles.inputWrapper}>
                <label className={styles.formLabel}>Team Name</label>
                <input
                  type="text"
                  name="team_name"
                  value={formData.team_name}
                  onChange={handleChange}
                  className={styles.formInput}
                  required
                />
              </div>
              <div className={styles.inputWrapper}>
                <label className={styles.formLabel}>Country</label>
                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className={styles.formInput}
                  required
                />
              </div>
              <div className={styles.inputWrapper}>
                <label className={styles.formLabel}>College Name</label>
                <input
                  type="text"
                  name="college"
                  value={formData.college}
                  onChange={handleChange}
                  className={styles.formInput}
                  required
                />
              </div>
              <div className={styles.inputWrapper}>
                <label className={styles.formLabel}>Team Leader Name</label>
                <input
                  type="text"
                  name="team_leader_name"
                  value={user.displayName}
                  onChange={handleChange}
                  className={styles.formInput}
                  required
                />
              </div>
              <div className={styles.inputWrapper}>
                <label className={styles.formLabel}>Team Leader Email</label>
                <input
                  type="text"
                  name="team_leader_email"
                  value={user?.email}
                  onChange={handleChange}
                  className={styles.formInput}
                  required
                />
              </div>
              <div className={styles.inputWrapper}>
                <label className={styles.formLabel}>Team Leader Contact</label>
                <input
                  type="number"
                  name="team_leader_phone"
                  value={formData.team_leader_phone}
                  onChange={handleChange}
                  className={styles.formInput}
                  required
                />
              </div>
              <div>
                <button
                  className={styles.formSubmit}
                  type="button"
                  onClick={() => {
                    const {
                      team_name,
                      country,
                      college,
                      team_leader_name,
                      team_leader_email,
                      team_leader_phone,
                    } = formData;

                    if (
                      !team_name ||
                      !country ||
                      !college ||
                      !team_leader_name ||
                      !team_leader_email ||
                      !team_leader_phone
                    ) {
                      toast.error(
                        "Please fill all required fields before proceeding!"
                      );
                      return;
                    }

                    setIsNext(true);
                  }}
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default RoboReg;
