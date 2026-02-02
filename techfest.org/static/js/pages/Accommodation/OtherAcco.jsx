import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import QRCode from "react-qr-code";
import { UserAuth } from "../../context/AuthContext";
import styles from "./OtherAcco.module.css";

const getCookie = (name) => {
    let cookieValue = null;
    if (document.cookie && document.cookie !== "") {
        const cookies = document.cookie.split(";");
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            if (cookie.substring(0, name.length + 1) === name + "=") {
                cookieValue = decodeURIComponent(
                    cookie.substring(name.length + 1)
                );
                break;
            }
        }
    }
    return cookieValue;
};

// Function to clean email (remove whitespace characters)
const cleanEmail = (email) => {
    return email.split('').filter(c => ![' ', '\n', '\t', '\r'].includes(c)).join('');
};

// Function to convert email to TF-ID
const emailToTfId = (email) => {
    const cleanedEmail = cleanEmail(email);
    if (!cleanedEmail) return 'TF-';
    const asciiValues = Array.from(cleanedEmail).map(char => char.charCodeAt(0));
    return 'TF-' + asciiValues.join('-');
};

const OtherAcco = () => {
    const { user } = UserAuth();
    const navigate = useNavigate();
    const [accoData, setAccoData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [statusMsg, setStatusMsg] = useState({ type: "", text: "" });

    const [checkin, setCheckin] = useState("");
    const [checkout, setCheckout] = useState("");

    const checkinSlots = [
        "Slot 1: 21st December, 5:00 AM to 9:00AM",
        "Slot 2: 21st December, 9:00AM to 12:00noon",
        "Slot 3: 21st December, 1:00PM to 6:00PM",
        "Slot 4: 21st December, 6:00PM to 11:59PM",
        "Slot 5: 22nd December, 12:00AM to 6:00AM",
        "Slot 6: 22nd December, 6:00AM to 12:00noon",
        "Slot 7: 22nd December, 12:00 to 9:00PM",
        "Slot 8: 22nd Dec, 9:00PM to 23rd Dec, 6:00AM",
        "Slot 9: Post 23rd December 6:00AM",
    ];

    const checkoutSlots = [
        "Slot 1: before 22nd December, 6:00PM",
        "Slot 2: 22nd December, 6:00PM to 23rd December, 6:00AM",
        "Slot 3: 23December 6:00AM to 11:59PM",
        "Slot 4: 24th December",
        "Slot 5: 25th December",
    ];

    useEffect(() => {
        const fetchAccoDetails = async () => {
            if (!user?.email) {
                setLoading(false);
                return;
            }

            try {
                const response = await axios.get(
                    "https://techfest.org/api/check_paid_acco/",
                    {
                        headers: {
                            "X-Email": user.email,
                        },
                    }
                );
                console.log("show response: ", response.data);

                if (response.data.has_paid) {
                    if (response.data.status === "Registered") {
                        setAccoData(response.data);
                        console.log(response.data);
                        if (response.data.checkin)
                            setCheckin(response.data.checkin);
                        if (response.data.checkout)
                            setCheckout(response.data.checkout);
                    } else {
                        setAccoData(null);
                    }
                } else {
                    navigate("/accommodation");
                }
            } catch (error) {
                if (error.response) {
                    console.error("Data:", error.response.data);
                    console.error("Status:", error.response.status);
                    console.error("Headers:", error.response.headers);
                } else if (error.request) {
                    console.error("No response received:", error.request);
                } else {
                    console.error("Error setting up request:", error.message);
                }
            } finally {
                setLoading(false);
            }
        };

        fetchAccoDetails();
    }, [user?.email, navigate]);

    const handleUpdate = async (e) => {
        e.preventDefault();
        setStatusMsg({ type: "", text: "" });

        if (!checkin || !checkout) {
            setStatusMsg({
                type: "error",
                text: "Please select both check-in and check-out slots.",
            });
            return;
        }

        try {
            const csrftoken = getCookie("csrftoken");

            const response = await axios.put(
                "https://techfest.org/api/update_acco_dates/",
                {
                    checkin: checkin,
                    checkout: checkout,
                },
                {
                    headers: {
                        "X-CSRFToken": csrftoken,
                        "Content-Type": "application/json",
                        "X-Email": user.email,
                    },
                    withCredentials: true,
                }
            );

            if (response.status === 200) {
                setStatusMsg({
                    type: "success",
                    text: "Accommodation dates updated successfully!",
                });
                setCheckin("");
                setCheckout("");
            }
        } catch (error) {
            console.error("Update error:", error);
            setStatusMsg({
                type: "error",
                text:
                    error.response?.data?.error ||
                    "An unexpected error occurred.",
            });
        }
    };

    if (loading)
        return <div className={styles.loading}>Loading details...</div>;

    if (!user) {
        return (
            <div className={styles.container}>
                Please log in to view accommodation details.
            </div>
        );
    }

    let displayMales = 0;
    let displayFemales = 0;

    if (accoData?.gender && accoData.gender.trim() !== "") {
        const g = accoData.gender.toLowerCase().trim();
        if (g === "male") {
            displayMales = 1;
            displayFemales = 0;
        } else {
            displayMales = 0;
            displayFemales = 1;
        }
    } else {
        displayMales = accoData?.no_of_male || 0;
        displayFemales = accoData?.no_of_female || 0;
    }

    // Generate TF-ID from email
    const tfId = user?.email ? emailToTfId(user.email) : 'TF-';

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h1 className={styles.title}>Accommodation Dashboard</h1>

                <div className={styles.detailsGrid}>
                    <div className={styles.detailItem}>
                        <label>Name</label>
                        <span>{user.displayName || accoData?.tfid}</span>
                    </div>
                    <div className={styles.detailItem}>
                        <label>Email</label>
                        <span>{user.email}</span>
                    </div>
                    <div className={styles.detailItem}>
                        <label>Phone</label>
                        <span>{accoData?.phone || "NA"}</span>
                    </div>
                    <div className={styles.detailItem}>
                        <label>TFID</label>
                        <span>{accoData?.tfid || "NA"}</span>
                    </div>
                    <div className={styles.detailItem}>
                        <label>No. of Males</label>
                        <span>{displayMales || 0}</span>
                    </div>
                    <div className={styles.detailItem}>
                        <label>No. of Females</label>
                        <span>{displayFemales || 0}</span>
                    </div>
                </div>

                <hr className={styles.divider} />

                <div className={styles.formSection}>
                    <h3>Update Schedule</h3>
                    <p className={styles.subtitle}>
                        Select your arrival and departure times.
                    </p>

                    <form onSubmit={handleUpdate}>
                        <div className={styles.formGroup}>
                            <label htmlFor="checkin">Check-in Slot</label>
                            <select
                                id="checkin"
                                value={checkin}
                                onChange={(e) => setCheckin(e.target.value)}
                                className={styles.select}
                            >
                                <option value="" disabled>
                                    -- Select Slot --
                                </option>
                                {checkinSlots.map((slot, idx) => (
                                    <option key={idx} value={slot}>
                                        {slot}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="checkout">Check-out Slot</label>
                            <select
                                id="checkout"
                                value={checkout}
                                onChange={(e) => setCheckout(e.target.value)}
                                className={styles.select}
                            >
                                <option value="" disabled>
                                    -- Select Slot --
                                </option>
                                {checkoutSlots.map((slot, idx) => (
                                    <option key={idx} value={slot}>
                                        {slot}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {statusMsg.text && (
                            <div
                                className={
                                    statusMsg.type === "error"
                                        ? styles.errorMsg
                                        : styles.successMsg
                                }
                            >
                                {statusMsg.text}
                            </div>
                        )}

                        <button type="submit" className={styles.updateBtn}>
                            Update Dates
                        </button>
                    </form>
                </div>

                <hr className={styles.divider} />
                <div className={styles.qrSection}>
                    <h1>Scan for Details</h1>
                    <div className={styles.qrContainer}>
                        <QRCode
                            size={256}
                            style={{
                                height: "auto",
                                maxWidth: "100%",
                                width: "100%",
                            }}
                            value={user?.email || ""}
                            viewBox={`0 0 256 256`}
                            fgColor="#ffffff"
                            bgColor="#0f0f0f"
                        />
                    </div>
                    <p className={styles.subtitle}>{user.email}</p>
                    <div style={{ 
                        marginTop: '16px', 
                        padding: '12px', 
                        background: 'rgba(212, 175, 55, 0.1)', 
                        borderRadius: '8px',
                        fontFamily: 'monospace',
                        fontSize: '12px',
                        color: '#d4af37',
                        wordBreak: 'break-all'
                    }}>
                        <strong>TF-ID:</strong> {tfId}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OtherAcco;