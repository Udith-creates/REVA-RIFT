import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./OverallBetting.module.css";
import { UserAuth } from "../../context/AuthContext.js";

const ConfirmationModal = ({ isOpen, onClose, onConfirm, teamName }) => {
    if (!isOpen) return null;
    return (
        <div className={styles.modalOverlay}>
            <div className={styles.modalContent}>
                <h3>Confirm Your Bet</h3>
                <p>
                    Are you sure you want to bet on <strong>{teamName}</strong>?
                    <br />
                    <span className={styles.warningText}>
                        You cannot change this decision later.
                    </span>
                </p>
                <div className={styles.modalActions}>
                    <button className={styles.cancelBtn} onClick={onClose}>
                        Cancel
                    </button>
                    <button className={styles.confirmBtn} onClick={onConfirm}>
                        Confirm Bet
                    </button>
                </div>
            </div>
        </div>
    );
};

const OverallBetting = () => {
    const { user } = UserAuth();

    const [teams, setTeams] = useState([]);
    const [points, setPoints] = useState(0);
    const [category, setCategory] = useState("60KG");
    const [loading, setLoading] = useState(false);

    const [votedTeams, setVotedTeams] = useState({});

    const [modalOpen, setModalOpen] = useState(false);
    const [selectedTeam, setSelectedTeam] = useState(null);

    const USER_EMAIL = user?.email;

    useEffect(() => {
        if (USER_EMAIL) {
            fetchUserData();
        }
    }, [user, USER_EMAIL]);

    useEffect(() => {
        fetchTeams();
    }, [category]);

    const fetchUserData = async () => {
        try {
            const response = await axios.get(
                `https://techfest.org/api/user_dashboard/`,
                { params: { email: USER_EMAIL } }
            );
            setPoints(response.data.user_points || 0);

            if (response.data.voted_teams) {
                setVotedTeams(response.data.voted_teams);
            }
        } catch (err) {
            console.error("Error fetching user data", err);
        }
    };

    const fetchTeams = async () => {
        setLoading(true);
        try {
            const response = await axios.get(
                `https://techfest.org/api/teams/?category=${category}`
            );
            setTeams(response.data);
        } catch (error) {
            console.error("Error fetching teams", error);
        }
        setLoading(false);
    };

    const initiateVote = (team) => {
        if (votedTeams[category]) return;
        setSelectedTeam(team);
        setModalOpen(true);
    };

    const confirmVote = async () => {
        if (!selectedTeam) return;

        try {
            const betSlipId = category === "60KG" ? 1 : 2;

            const response = await axios.post(
                "https://techfest.org/api/place_overall_bet/",
                {
                    user_id: user.id,
                    team_id: selectedTeam.id,
                    bet_slip_id: betSlipId,
                }
            );

            if (response.status === 201) {
                setVotedTeams((prev) => ({
                    ...prev,
                    [category]: selectedTeam.id,
                }));
                alert("Vote placed successfully!");
            }
        } catch (error) {
            alert(error.response?.data?.error || "Failed to place bet");
        } finally {
            setModalOpen(false);
            setSelectedTeam(null);
        }
    };

    return (
        <div className={styles.wrapper}>
            {/* Modal */}
            <ConfirmationModal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                onConfirm={confirmVote}
                teamName={selectedTeam?.team_name}
            />

            <header className={styles.header}>
                <div className={styles.userProfile}>
                    <p className={styles.userName}>{user?.name}</p>
                </div>
            </header>

            <main className={styles.container}>
                <div className={styles.titleSection}>
                    <h1 className={styles.mainTitle}>Final Champion</h1>
                    <p className={styles.subTitle}>
                        Select the bot you believe will dominate.
                    </p>
                    <p className={styles.userPoints}>{points} PTS</p>
                </div>

                <div className={styles.tabContainer}>
                    {["60KG", "30KG"].map((cat) => (
                        <button
                            key={cat}
                            className={`${styles.tab} ${
                                category === cat ? styles.activeTab : ""
                            }`}
                            onClick={() => setCategory(cat)}
                        >
                            {cat} Division
                        </button>
                    ))}
                </div>

                <motion.div layout className={styles.grid}>
                    <AnimatePresence mode="popLayout">
                        {teams.map((team) => {
                            const isVotedForThis =
                                votedTeams[category] === team.id;
                            const isCategoryLocked = !!votedTeams[category];

                            return (
                                <motion.div
                                    key={team.id}
                                    layout
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className={styles.card}
                                >
                                    <div className={styles.imageBox}>
                                        <img
                                            src={`https://techfest.org${team.photo}`}
                                            alt={team.team_name}
                                        />
                                        {isVotedForThis && (
                                            <div className={styles.votedBadge}>
                                                YOUR CHOICE
                                            </div>
                                        )}
                                    </div>
                                    <div className={styles.cardBody}>
                                        <h3 className={styles.teamName}>
                                            {team.team_name}
                                        </h3>
                                        <p className={styles.description}>
                                            {team.description}
                                        </p>

                                        <button
                                            disabled={isCategoryLocked}
                                            onClick={() => initiateVote(team)}
                                            className={`${styles.voteBtn} ${
                                                isCategoryLocked
                                                    ? styles.disabled
                                                    : ""
                                            }`}
                                        >
                                            {isVotedForThis
                                                ? "Voted"
                                                : isCategoryLocked
                                                ? "Locked"
                                                : "Bet on Win"}
                                        </button>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </motion.div>
            </main>
        </div>
    );
};

export default OverallBetting;
