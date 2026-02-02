import React, { useState, useEffect } from "react";
import axios from "axios";
import styles from "./BettingPortal.module.css";
import { UserAuth } from "../../context/AuthContext.js";

const API_BASE_URL = "https://techfest.org/api";

const BettingPage = () => {
    const { user, logOut } = UserAuth();
    const [points, setPoints] = useState(0);
    const [matches, setMatches] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const USER_EMAIL = user?.email;

    useEffect(() => {
        if (USER_EMAIL) {
            fetchData();
        }
    }, [user, USER_EMAIL]);

    const fetchData = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/get_dashboard/`, {
                params: { email: USER_EMAIL },
            });
            setPoints(response.data.user_points);
            setMatches(response.data.matches);
            setLoading(false);
        } catch (err) {
            setError("Failed to load betting data.");
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleBet = async (matchId, teamId) => {
        try {
            await axios.post(`${API_BASE_URL}/place_bet/`, {
                email: USER_EMAIL,
                match_id: matchId,
                team_id: teamId,
            });
            fetchData();
            alert("Bet placed successfully!");
        } catch (err) {
            alert(err.response?.data?.error || "Something went wrong");
        }
    };

    if (loading) return <div className={styles.loading}>Loading Arena...</div>;

    return (
        <div className={styles.pageContainer}>
            <div className={styles.headerStats}>
                <div className={styles.title}>
                    <h1>ROBOWARS BETTING PORTAL</h1>
                    <p className={styles.subTitle}>Bet wisely, win glory.</p>
                </div>
                <div style={{ textAlign: "right" }}>
                    <p className={styles.pointsLabel}>Your Points</p>
                    <p className={styles.pointsValue}>
                        {points} <span className={styles.ptsText}>PTS</span>
                    </p>
                </div>
            </div>

            <div className={styles.matchesGrid}>
                {matches.map((match) => (
                    <MatchCard key={match.id} match={match} onBet={handleBet} />
                ))}
            </div>
        </div>
    );
};

const MatchCard = ({ match, onBet }) => {
    const isClosed = match.is_closed || match.winning_team !== null;
    const userHasBet = match.user_bet !== null;
    const scenarioLabel = match.scenario.replace("_", " / -");

    const winningTeamId = match.winning_team;

    return (
        <div className={styles.matchCard}>
            <div className={styles.riskBadge}>
                <span className={styles.riskText}>Risk: +{scenarioLabel}</span>
            </div>

            <div className={styles.matchBody}>
                {/* Team A */}
                <TeamSection
                    team={match.team_a}
                    matchId={match.id}
                    isClosed={isClosed}
                    hasBet={userHasBet}
                    betOnThis={match.user_bet?.chosen_team === match.team_a.id}
                    winningTeamId={winningTeamId}
                    onBet={onBet}
                />

                <div className={styles.vsDivider}>
                    <div className={styles.vsText}>VS</div>
                    {isClosed && !winningTeamId && (
                        <span className={styles.closedBadge}>Closed</span>
                    )}
                </div>

                {/* Team B */}
                <TeamSection
                    team={match.team_b}
                    matchId={match.id}
                    isClosed={isClosed}
                    hasBet={userHasBet}
                    betOnThis={match.user_bet?.chosen_team === match.team_b.id}
                    winningTeamId={winningTeamId}
                    onBet={onBet}
                />
            </div>
        </div>
    );
};

const TeamSection = ({
    team,
    matchId,
    isClosed,
    hasBet,
    betOnThis,
    winningTeamId,
    onBet,
}) => {
    const isSelected = betOnThis;
    const matchHasWinner =
        winningTeamId !== null && winningTeamId !== undefined;
    const isWinner = matchHasWinner && winningTeamId === team.id;

    let sectionClass = styles.teamSection;
    let isDisabled = isClosed || hasBet;

    if (matchHasWinner) {
        if (isWinner) {
            sectionClass = `${styles.teamSection} ${styles.winnerCard}`;
        } else {
            sectionClass = `${styles.teamSection} ${styles.loserCard}`;
        }
    } else {
        if (isSelected) {
            sectionClass = `${styles.teamSection} ${styles.selected}`;
        } else if (hasBet && !isSelected) {
            sectionClass = `${styles.teamSection} ${styles.dimmed}`;
        } else if (isDisabled) {
            sectionClass = `${styles.teamSection} ${styles.isDisabled}`;
        }
    }

    return (
        <div className={sectionClass}>
            <div className={styles.teamImageWrapper}>
                <img
                    src={`https://techfest.org${team.photo}`}
                    alt={team.team_name}
                    className={styles.teamImage}
                />
            </div>
            <div className={styles.slipContent}>
                <h3 className={styles.teamName}>{team.team_name}</h3>
                <span className={styles.categoryTag}>{team.category}</span>

                {matchHasWinner ? (
                    isWinner ? (
                        <div className={styles.winnerBadge}>WINNER</div>
                    ) : (
                        <div className={styles.resultText}>DEFEATED</div>
                    )
                ) : isSelected ? (
                    <div className={styles.betPlacedBadge}>BET PLACED</div>
                ) : (
                    <button
                        onClick={() => onBet(matchId, team.id)}
                        disabled={isDisabled}
                        className={styles.betButton}
                    >
                        {isClosed ? "LOCKED" : "BET"}
                    </button>
                )}
            </div>
        </div>
    );
};

export default BettingPage;
