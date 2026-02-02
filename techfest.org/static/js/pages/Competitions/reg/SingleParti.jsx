import React, { useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { UserAuth } from '../../../context/AuthContext';
import styles from './SingleParti.module.css';

const SingleParti = () => {
  axios.defaults.xsrfCookieName = 'csrftoken';
  axios.defaults.xsrfHeaderName = 'X-CSRFToken';

  const { compiName } = useParams();
  const { user } = UserAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    compi_name: compiName,
    team_leader_name: user?.displayName,
    team_leader_email: user?.email,
    parti1_name: '',
    parti1_email: '',
    parti2_name: '',
    parti2_email: '',
    parti3_name: '',
    parti3_email: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(formData);
    axios.post('https://techfest.org/api/single_parti/', formData)
      .then((response) => {
        alert('Form submitted successfully!');
        navigate(`/competitions/${compiName}`);
        window.location.reload();
      })
      .catch((error) => {
        console.error('Error:', error);
      });
  };

  return (
    <div className={styles.singlePartiForm}>
      <h3>Single Participant Registration</h3>
      <form onSubmit={handleSubmit}>
        <label>
          Name:
          <input
            type="text"
            name="team_leader_name"
            value={user?.displayName || ""}
            disabled
            className={styles.formInput}
          />
        </label>
        <br />

        <label>
          Email:
          <input
            type="email"
            name="team_leader_email"
            value={user?.email || ""}
            disabled
            className={styles.formInput}
          />
        </label>
        <br />

        <input
          type="submit"
          value="Submit"
          className={styles.submitButton}
        />
      </form>
    </div>
  );
};

export default SingleParti;
