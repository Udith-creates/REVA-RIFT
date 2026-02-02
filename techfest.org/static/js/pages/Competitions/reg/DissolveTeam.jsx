import React, { useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { UserAuth } from '../../../context/AuthContext';
import styles from './DissolveTeam.module.css';

const DissolveTeam = () => {
  axios.defaults.xsrfCookieName = 'csrftoken';
  axios.defaults.xsrfHeaderName = 'X-CSRFToken';

  const { user } = UserAuth();
  const [teamId, setTeamId] = useState('');
  const [error, setError] = useState('');
  const { compiName } = useParams();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      parti_email: user?.email,
    };

    try {
      const config = {
        headers: {
          'X-Team-ID': teamId,
        },
        data, // axios.delete requires data in config
      };

      const response = await axios.delete(
        'https://techfest.org/api/delete_team/',
        config
      );

      console.log(response.data);
      alert('Team dissolved successfully!');
      navigate(`/competitions/${compiName}`);
      window.location.reload();
    } catch (error) {
      console.error(error);
      setError('Failed to dissolve team. Please check your Team ID or try again.');
    }
  };

  return (
    <div className={styles.dissolveContainer}>
      <div className={styles.dissolveCard}>
        <h2 className={styles.dissolveTitle}>Dissolve Team</h2>
        <p className={styles.dissolveText}>
          To confirm, please enter your <strong>Team ID</strong> below:
        </p>
        <form onSubmit={handleSubmit} className={styles.dissolveForm}>
          <input
            type="text"
            name="teamId"
            value={teamId}
            onChange={(e) => setTeamId(e.target.value)}
            placeholder="Enter Team ID"
            className={styles.dissolveInput}
            required
          />
          {error && <p className={styles.error}>{error}</p>}
          <div className={styles.buttonGroup}>
            <button type="submit" className={styles.dissolveButton}>
              Dissolve Team
            </button>
            <button
              type="button"
              className={styles.cancelButton}
              onClick={() => navigate(`/competitions/${compiName}`)}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DissolveTeam;
