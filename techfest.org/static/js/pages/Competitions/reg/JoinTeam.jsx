import React, { useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { UserAuth } from './../../../context/AuthContext';
import styles from './JoinTeam.module.css';

const JoinTeam = () => {
  axios.defaults.xsrfCookieName = "csrftoken";
  axios.defaults.xsrfHeaderName = "X-CSRFToken";

  const [romeo, setRomeo] = useState(false);
  const { compiName } = useParams();
  const { user } = UserAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    team_id: "",
    parti_name: user?.displayName,
    parti_email: user?.email,
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setRomeo(true);

    // const config = {
    //   headers: {
    //     "X-Team-ID": formData.team_id,
    //   },
    // };

    // const data = {
    //   parti_name: user?.displayName,
    //   parti_email: user?.email,
    // };
    const data = {
      team_id: formData.team_id,
      parti_name: user?.displayName,
      parti_email: user?.email,
    };

    // axios
    //   .put("https://techfest.org/api/join_team/", data)
    //   .then((response) => {
    //     alert("Joined successfully!");
    //     navigate(`/competitions/${compiName}`);
    //     window.location.reload();
    //   })
    //   .catch((error) => {
    //     alert("Failed to join team. Please check the Team ID and try again.");
    //     console.error(error);
    //   })
    //   .finally(() => {
    //     setRomeo(false);
    //   });
    axios
    .put("https://techfest.org/api/join_team/", data)
    .then((response) => {
      alert("Joined successfully!");
      navigate(`/competitions/${compiName}`);
      window.location.reload();
    })
    .catch((error) => {
      const errMsg = error.response?.data?.message || "Failed to join team. Please try again.";
      alert(errMsg);
      console.error(error);
    })
    .finally(() => {
      setRomeo(false);
    });
  };

  return (
    <div className={styles.joinTeamContainer}>
      <h1 className={styles.heading}>Join a Team</h1>
      <form onSubmit={handleSubmit} className={styles.form}>
        <label htmlFor="team_id" className={styles.label}>
          Enter Team ID:
        </label>
        <input
          type="text"
          name="team_id"
          value={formData.team_id}
          onChange={handleChange}
          placeholder="Enter Team ID"
          className={styles.input}
          required
        />
        {romeo ? (
          <div className={styles.submitting}>Submitting...</div>
        ) : (
          <button type="submit" className={styles.submitButton}>
            Join Team
          </button>
        )}
      </form>
    </div>
  );
};

export default JoinTeam;



// import React, { useState } from "react";
// import axios from "axios";
// import CustomPopup from './../../../components/Popup/index';
// import { useParams, useNavigate } from "react-router-dom";
// import { UserAuth } from './../../../context/AuthContext';
// import styles from './RegButtons.module.css';

// const JoinTeam = () => {
//   axios.defaults.xsrfCookieName = "csrftoken";
//   axios.defaults.xsrfHeaderName = "X-CSRFToken";

//   const [romeo, setRomeo] = useState(false);
//   const { compiName } = useParams();
//   const { user } = UserAuth();
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     team_id: "",
//     parti_name: user?.displayName,
//     parti_email: user?.email,
//   });

//   const handleChange = (event) => {
//     const { name, value } = event.target;
//     setFormData((prevData) => ({
//       ...prevData,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = (e) => {
//     setRomeo(true);
//     e.preventDefault();

//     const config = {
//       headers: {
//         "X-Team-ID": formData.team_id,
//       },
//     };

//     const data = {
//       parti_name: user?.displayName,
//       parti_email: user?.email,
//     };

//     console.log(data);

//     axios
//       .put("/api/join_team/", data, config)
//       .then((response) => {
//         console.log(response.data);
//         alert("Joined succesfully!!");
//         navigate(`/competitions/${compiName}`);
//         window.location.reload(); 
//       })
//       .catch((error) => {
//         alert(error)
//         console.error(error);
//       });
//   };

//   const [visibility, setVisibility] = useState(false);

//   const popupCloseHandler = (e) => {
//     setVisibility(e);
//   };

//   return (
//     <div className="dissolveTeam jonojono" style={{ zIndex: "3", width: "200px",display:'flex',justifyContent:'center' }}>
//       <div
//         onClick={() => setVisibility(!visibility)}
//         className={styles.join_team}
//         style={{ cursor: "pointer" }}
//       >
//         {/* <div className={styles.join_rect1}></div> */}
//         <div className={styles.join_rect2}> </div>
//       </div>

//       <CustomPopup
//         onClose={() => popupCloseHandler(false)}
//         show={visibility}
//         style={{
//           width: "50%",
//         }}
//       >
//         <form onSubmit={handleSubmit}>
//           <label>
//             Enter team-ID of the team you want to join: <br />
//             <input
//               type="text"
//               name="team_id"
//               value={formData.team_id}
//               onChange={handleChange}
//               placeholder="Enter team-ID"
//               className="jointeaminput"
//             />
//           </label>{" "}
//           <br />
//           {romeo ? (
//             <div className="joinSubmit">Submitting...</div>
//           ) : (
//             <input type="submit" value="Submit" className="joinsubmit" />
//           )}
//         </form>
//       </CustomPopup>
//     </div>
//   );
// };

// export default JoinTeam;
