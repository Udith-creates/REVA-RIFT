import React, { useState, useLayoutEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { UserAuth } from "./../../../context/AuthContext.js";
import styles from "./IFTReg.module.css";
import { toast } from "react-toastify";
import { m } from "framer-motion";

const IFTReg = () => {
    axios.defaults.xsrfCookieName = "csrftoken";
    axios.defaults.xsrfHeaderName = "X-CSRFToken";

    useLayoutEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const [romeo, setRegistering] = useState(false);
    const { catName } = useParams();
    const { user } = UserAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        category: catName,
        driver_name: user.displayName,
        driver_email: user.email,
        driver_phone: "",
        pit_name: "",
        pit_email: "",
        pit_phone: "",
        pincode: "",
        address: "",
        country: "",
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
                "https://techfest.org/api/ift_reg/",
                formData
            );

            if (response.status === 200 || response.status === 201) {
                toast.success("Registered Successfully!");
                navigate(`/fullthrottle`);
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
                    <div className={styles.regFormContainer}>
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
                            <label className={styles.formLabel}>Addrress</label>
                            <input
                                type="text"
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                className={styles.formInput}
                                required
                            />
                        </div>
                        <div className={styles.inputWrapper}>
                            <label className={styles.formLabel}>Pincode</label>
                            <input
                                type="number"
                                name="pincode"
                                value={formData.pincode}
                                onChange={handleChange}
                                className={styles.formInput}
                                required
                            />
                        </div>
                        <div className={styles.inputWrapper}>
                            <label className={styles.formLabel}>Driver Name</label>
                            <input
                                type="text"
                                name="display_name"
                                value={user.displayName}
                                onChange={handleChange}
                                className={styles.formInput}
                                required
                            />
                        </div>
                        <div className={styles.inputWrapper}>
                            <label className={styles.formLabel}>Driver Email</label>
                            <input
                                type="text"
                                name="driver_email"
                                value={user?.email}
                                onChange={handleChange}
                                className={styles.formInput}
                                required
                            />
                        </div>
                        <div className={styles.inputWrapper}>
                            <label className={styles.formLabel}>Driver Contact</label>
                            <input
                                type="number"
                                name="driver_phone"
                                value={formData.driver_phone}
                                onChange={handleChange}
                                className={styles.formInput}
                                required
                            />
                        </div>
                        <div className={styles.inputWrapper}>
                            <label className={styles.formLabel}>Pit Name</label>
                            <input
                                type="text"
                                name="pit_name"
                                value={formData.pit_name}
                                onChange={handleChange}
                                className={styles.formInput}
                                required
                            />
                        </div>
                        <div className={styles.inputWrapper}>
                            <label className={styles.formLabel}>Pit Email</label>
                            <input
                                type="text"
                                name="pit_email"
                                value={formData.pit_email}
                                onChange={handleChange}
                                className={styles.formInput}
                                required
                            />
                        </div>
                        <div className={styles.inputWrapper}>
                            <label className={styles.formLabel}>Pit Contact</label>
                            <input
                                type="number"
                                name="pit_phone"
                                value={formData.pit_phone}
                                onChange={handleChange}
                                className={styles.formInput}
                                required
                            />
                        </div>
                        <div>
                            <div>
                                {romeo ? (
                                    <button type="submit" className={styles.formSubmit} disabled>
                                        Submitting...
                                    </button>
                                ) : (
                                    <button
                                        className={styles.formSubmit}
                                        type="submit"
                                        onClick={() => {
                                            const {
                                                country,
                                                driver_name,
                                                driver_email,
                                                driver_phone,
                                            } = formData;

                                            if (
                                                !country ||
                                                !driver_name ||
                                                !driver_email ||
                                                !driver_phone
                                            ) {
                                                toast.error(
                                                    "Please fill all required fields before proceeding!"
                                                );
                                                return;
                                            }
                                        }}
                                    >
                                        Submit
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default IFTReg;
