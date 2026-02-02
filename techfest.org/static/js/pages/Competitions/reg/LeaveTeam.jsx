import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { UserAuth } from './../../../context/AuthContext';
import styles from './LeaveTeam.module.css';

const LeaveTeam = ({ compiName, teamId, onLeaveSuccess }) => {
  axios.defaults.xsrfCookieName = 'csrftoken';
  axios.defaults.xsrfHeaderName = 'X-CSRFToken';

  const { user } = UserAuth();
  const [error, setError] = useState('');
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
      };

      const response = await axios.put(
        'https://techfest.org/api/leave_team/',
        data,
        config
      );

      console.log(response.data);
      alert('Left team successfully!');

      // Refresh parent
      if (onLeaveSuccess) {
        onLeaveSuccess();
      }

      navigate(`/competitions/${compiName}`);
    } catch (error) {
      console.error(error);
      setError('Failed to leave team. Please try again.');
    }
  };

  return (
    <div className={styles.leaveContainer}>
      <form onSubmit={handleSubmit} className={styles.leaveForm}>
        {/* <p>Click below to leave this team.</p> */}
        {error && <p className={styles.error}>{error}</p>}
        <button type="submit">Leave Team</button>
      </form>
    </div>
  );
};

export default LeaveTeam;

// import React, { useState } from 'react';
// import { useNavigate, useParams } from 'react-router-dom';
// import axios from 'axios';
// import { UserAuth } from './../../../context/AuthContext';
// import styles from './LeaveTeam.module.css';

// const LeaveTeam = () => {
//   axios.defaults.xsrfCookieName = 'csrftoken';
//   axios.defaults.xsrfHeaderName = 'X-CSRFToken';

//   const { user } = UserAuth();
//   const { compiName } = useParams();
//   const [teamId, setTeamId] = useState('');
//   const [error, setError] = useState('');
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const data = {
//       parti_email: user?.email,
//     };

//     try {
//       const config = {
//         headers: {
//           'X-Team-ID': teamId,
//         },
//       };

//       const response = await axios.put('https://techfest.org/api/leave_team/', data, config);
//       console.log(response.data);
//       alert('Left team successfully!');
//       navigate(`/competitions/${compiName}`);
//       window.location.reload();
//     } catch (error) {
//       console.error(error);
//       setError("Failed to leave team. Please check your Team ID or try again.");
//     }
//   };

//   return (
//     <div className={styles.leaveContainer}>
//       <h2>Leave Team</h2>
//       <form onSubmit={handleSubmit} className={styles.leaveForm}>
//         <label htmlFor="teamId">Enter your Team ID to confirm:</label>
//         <input
//           type="text"
//           name="teamId"
//           id="teamId"
//           value={teamId}
//           onChange={(e) => setTeamId(e.target.value)}
//           required
//         />
//         {error && <p className={styles.error}>{error}</p>}
//         <button type="submit">Leave Team</button>
//       </form>
//     </div>
//   );
// };

// export default LeaveTeam;

