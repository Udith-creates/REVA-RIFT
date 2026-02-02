import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { UserAuth } from './../../../context/AuthContext';
import styles from './CreateTeam.module.css'; 

const CreateTeam = () => {
  axios.defaults.xsrfCookieName = "csrftoken";
  axios.defaults.xsrfHeaderName = "X-CSRFToken";

  const [romeo, setRomeo] = useState(false);
  const { compiName } = useParams();
  const { user } = UserAuth();
  const googleId = user.email;
  const name = user.displayName;
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    compi_name: compiName,
    team_leader_name: user?.displayName,
    team_leader_email: user?.email,
    parti1_name: "",
    parti1_email: "",
    parti2_name: "",
    parti2_email: "",
    parti3_name: "",
    parti3_email: "",
    parti4_name: "",
    parti4_email: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    setRomeo(true);
    event.preventDefault();

    if (compiName === "Blixathon") {
      axios
        .post("https://techfest.org/api/create_team/", formData)
        .then((response) => {
          alert("Team formed successfully!");
          window.open(
            "https://forms.zohopublic.in/blixeducation1/form/RegistrationCurrent/formperma/vGRNsxLztlo8ck2K_9ZsUQWQb_ouhKAnuO2zpJKgK7w",
            "_blank"
          );
          navigate(`/competitions/${compiName}`);
        })
        .catch((error) => {
          console.log(formData);
          console.error("Error:", error);
          alert("Error forming team. Please try again.");
          navigate(`/competitions/${compiName}`);
        });
      return;
    }

    axios
      .post("https://techfest.org/api/create_team/", formData)
      .then((response) => {
        alert("Formed succesfully!!");
        navigate(`/competitions/${compiName}`);
        // Handle the success response
        console.log(response);
      })
      .catch((error) => {
        console.log(formData)
        console.error("Error:", error);
        if (
          error.response &&
          error.response.data &&
          error.response.data.error === "User not registered"
        ) {
          // User is not registered, show an alert or take appropriate action
          alert(
            "One of the user is not registered. Please register before creating a team."
          );
        } else {
          // Handle other errors
        }
      });
  };

  const handleFocus = (e) => {
    const label = e.target.previousSibling;
    label.classList.add(styles.floatingLabel);
  };

  const handleBlur = (e) => {
    if (e.target.value === "") {
      const label = e.target.previousSibling;
      label.classList.remove(styles.floatingLabel);
    }
  };

  return (
    <div> {/* <div style={top}> */}
      <div className={styles.bgitis}>
        <div className={styles.overlay}>
          {/* {compiName} */}
          <form className={styles.godhelp} onSubmit={handleSubmit}>
            <div className={styles.regFormContainer}>
              <div className={`row ${styles.multiWrapper}`}>
                <div className={`col-md-6 ${styles.inputWrapper}`}>
                  <label
                    className={`${styles.floatingLabel} ${styles.formLabel}`}
                  >
                    Team Leader Name:
                  </label>
                  <input
                    type="text"
                    name="team_leader_name"
                    value={user?.displayName}
                    onFocus={handleFocus}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={styles.formInput}
                    disabled
                    required
                  />
                </div>
                <div className={`col-md-6 ${styles.inputWrapper}`}>
                  <label
                    className={`${styles.floatingLabel} ${styles.formLabel}`}
                  >
                    Team Leader Email:
                  </label>
                  <input
                    type="email"
                    name="team_leader_email"
                    value={user?.email}
                    onFocus={handleFocus}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={styles.formInput}
                    disabled
                    required
                  />
                </div>
              </div>

              {compiName === "PackEdge" && (
                <div className={`row ${styles.multiWrapper}`}>
                  <p>Minimum 2 participants are required to register for this competition</p>

                <div className={`col-md-6 ${styles.inputWrapper}`}>
                  <label
                    className={`${styles.floatingLabel1} ${styles.formLabel}`}
                  >
                    Participant 1 Name:
                  </label>
                  <input
                    type="text"
                    name="parti1_name"
                    required
                    value={formData.parti1_name}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    className={styles.formInput}
                  />
                </div>
                <div className={`col-md-6 ${styles.inputWrapper}`}>
                  <label
                    className={`${styles.floatingLabel1} ${styles.formLabel}`}
                  >
                    Participant 1 Email:
                  </label>
                  <input
                    type="email"
                    name="parti1_email"
                    required
                    value={formData.parti1_email}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    className={styles.formInput}
                  />
                </div>
              </div>
              )}

              {compiName !== "PackEdge" && (
                <div className={`row ${styles.multiWrapper}`}>
                <div className={`col-md-6 ${styles.inputWrapper}`}>
                  <label
                    className={`${styles.floatingLabel1} ${styles.formLabel}`}
                  >
                    Participant 1 Name:
                  </label>
                  <input
                    type="text"
                    name="parti1_name"
                    value={formData.parti1_name}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    className={styles.formInput}
                  />
                </div>
                <div className={`col-md-6 ${styles.inputWrapper}`}>
                  <label
                    className={`${styles.floatingLabel1} ${styles.formLabel}`}
                  >
                    Participant 1 Email:
                  </label>
                  <input
                    type="email"
                    name="parti1_email"
                    value={formData.parti1_email}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    className={styles.formInput}
                  />
                </div>
              </div>
              )}
              <div className={`row ${styles.multiWrapper}`}>
                <div className={`col-md-6 ${styles.inputWrapper}`}>
                  <label
                    className={`${styles.floatingLabel1} ${styles.formLabel}`}
                  >
                    Participant 2 Name:
                  </label>
                  <input
                    type="text"
                    name="parti2_name"
                    value={formData.parti2_name}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    className={styles.formInput}
                  />
                </div>
                <div className={`col-md-6 ${styles.inputWrapper}`}>
                  <label
                    className={`${styles.floatingLabel1} ${styles.formLabel}`}
                  >
                    Participant 2 Email:
                  </label>
                  <input
                    type="email"
                    name="parti2_email"
                    value={formData.parti2_email}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    className={styles.formInput}
                  />
                </div>
              </div>

              {/* Participant 3 → only show if NOT Algorithmic Trading */}
{compiName !== "Algorithmic Trading" && (
  <div className={`row ${styles.multiWrapper}`}>
    <div className={`col-md-6 ${styles.inputWrapper}`}>
      <label className={`${styles.floatingLabel1} ${styles.formLabel}`}>
        Participant 3 Name:
      </label>
      <input
        type="text"
        name="parti3_name"
        value={formData.parti3_name}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        className={styles.formInput}
      />
    </div>
    <div className={`col-md-6 ${styles.inputWrapper}`}>
      <label className={`${styles.floatingLabel1} ${styles.formLabel}`}>
        Participant 3 Email:
      </label>
      <input
        type="email"
        name="parti3_email"
        value={formData.parti3_email}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        className={styles.formInput}
      />
    </div>
  </div>
)}
<div className={`row ${styles.multiWrapper}`}>
                <div className={`col-md-6 ${styles.inputWrapper}`}>
                  <label
                    className={`${styles.floatingLabel1} ${styles.formLabel}`}
                  >
                    Participant 4 Name:
                  </label>
                  <input
                    type="text"
                    name="parti4_name"
                    value={formData.parti4_name}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    className={styles.formInput}
                  />
                </div>
                <div className={`col-md-6 ${styles.inputWrapper}`}>
                  <label
                    className={`${styles.floatingLabel1} ${styles.formLabel}`}
                  >
                    Participant 4 Email:
                  </label>
                  <input
                    type="email"
                    name="parti4_email"
                    value={formData.parti4_email}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    className={styles.formInput}
                  />
                </div>
              </div>
              {/* <div className={`row ${styles.multiWrapper}`}>
                <div className={`col-md-6 ${styles.inputWrapper}`}>
                  <label
                    className={`${styles.floatingLabel1} ${styles.formLabel}`}
                  >
                    Participant 3 Name:
                  </label>
                  <input
                    type="text"
                    name="parti3_name"
                    value={formData.parti3_name}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    className={styles.formInput}
                  />
                </div>
                <div className={`col-md-6 ${styles.inputWrapper}`}>
                  <label
                    className={`${styles.floatingLabel1} ${styles.formLabel}`}
                  >
                    Participant 3 Email:
                  </label>
                  <input
                    type="email"
                    name="parti3_email"
                    value={formData.parti3_email}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    className={styles.formInput}
                  />
                </div>
              </div> */}
              {romeo ? (
                <div className={styles.formSubmit}>Submitting...</div>
              ) : (
                <input
                  type="submit"
                  value="Submit"
                  onChange={handleChange}
                  className={styles.formSubmit}
                />
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateTeam;
