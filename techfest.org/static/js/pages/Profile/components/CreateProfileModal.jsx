import React, { useState, useRef } from "react";
import axios from "axios";
import styles from "./CreateProfileModal.module.css";
import { toast } from "react-toastify";

const CreateProfileModal = ({ user, passType, onClose }) => {
  const [step, setStep] = useState(1);
  const [selfie, setSelfie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedDays, setSelectedDays] = useState([]);
  const [passReason, setPassReason] = useState([]);

  const uploadInputRef = useRef(null);

  const [form, setForm] = useState({
    email: user?.email || "",
    name: "",
    phone: "",
    college: "",
    pincode: "",
    city: "",
    govt_id_type: "aadhaar",
    govt_id_last4: "",
  });

  // Define available days based on pass type
  const availableDays = passType === "general" 
    ? [{ key: "day3", label: "24 Dec", sub: "Wed" }]
    : [
        // { key: "day2", label: "23 Dec", sub: "Tue" },
        { key: "day3", label: "24 Dec", sub: "Wed" },
      ];

  /* ---------------- TOGGLES ---------------- */

  const toggleDay = (day) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const toggleReason = (reason) => {
    setPassReason((prev) =>
      prev.includes(reason)
        ? prev.filter((r) => r !== reason)
        : [...prev, reason]
    );
  };

  /* ---------------- STEP VALIDATIONS ---------------- */

  const handleStep1Next = () => {
    if (!form.name.trim()) return toast.error("Name is required");
    if (!form.college.trim())
      return toast.error("College / Organization / School is required");
    if (!form.phone.trim()) return toast.error("Phone number is required");
    setStep(2);
  };

  const handleStep2Next = () => {
    if (selectedDays.length === 0)
      return toast.error("Select at least one day");
    setStep(3);
  };

  /* ---------------- IMAGE ---------------- */

  const handleImage = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image must be under 2MB");
      e.target.value = "";
      return;
    }

    setSelfie(file);
  };

  /* ---------------- SUBMIT ---------------- */

  const handleSubmit = async () => {
    if (!selfie) return toast.error("Please upload a selfie");

    if (!/^\d{4}$/.test(form.govt_id_last4)) {
      toast.error("Enter valid last 4 digits");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    Object.entries(form).forEach(([k, v]) => formData.append(k, v));
    selectedDays.forEach((day) => formData.append("days[]", day));
    formData.append("profile_pic", selfie);

    try {
      await axios.post("https://techfest.org/api/profile/create/", formData, {
        headers: { Email: user.email },
      });

      toast.success("Pass generated successfully");
      window.location.reload();
    } catch (err) {
      toast.error("Profile creation failed");
      setLoading(false);
    }
  };

  /* ---------------- UI ---------------- */

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        {/* STEPPER */}
        <div className={styles.stepper}>
          {[1, 2, 3, 4].map((num) => (
            <div
              key={num}
              className={`${styles.stepCircle} ${
                step >= num ? styles.activeStep : ""
              }`}
            >
              {num}
            </div>
          ))}
        </div>

        {/* STEP 1 – BASIC DETAILS */}
        {step === 1 && (
          <>
            <input
              className={styles.field}
              placeholder="Email"
              value={form.email}
              disabled
            />

            <input
              className={styles.field}
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <input
              className={styles.field}
              placeholder="College / Organization / School"
              value={form.college}
              onChange={(e) => setForm({ ...form, college: e.target.value })}
            />

            <input
              className={styles.field}
              placeholder="Phone Number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />

            <button className={styles.nextBtn} onClick={handleStep1Next}>
              Next
            </button>
          </>
        )}

        {/* STEP 2 – DAYS SELECTION */}
        {step === 2 && (
          <>
            <p className={styles.dayLabel}>
              Day(s) you will be attending the fest
            </p>

            <div className={styles.daySelect}>
              {availableDays.map((day) => (
                <button
                  key={day.key}
                  type="button"
                  onClick={() => toggleDay(day.key)}
                  className={`${styles.dayBtn} ${
                    selectedDays.includes(day.key) ? styles.activeDay : ""
                  }`}
                >
                  <span className={styles.dayMain}>{day.label}</span>
                  <span className={styles.daySub}>{day.sub}</span>
                </button>
              ))}
            </div>

            {passType === "general" && (
              <p className={styles.securityNote}>
                General Visitor Pass is valid for 24th December only.
              </p>
            )}

            {passType === "workshop_compi_acco" && (
              <p className={styles.securityNote}>
                Select the days you will be attending for Competition/Workshop/Accommodation.
              </p>
            )}

            <button className={styles.nextBtn} onClick={handleStep2Next}>
              Next
            </button>
          </>
        )}

        {/* STEP 3 – SELFIE */}
        {step === 3 && (
          <>
            <div className={styles.selfieWrapper}>
              {selfie ? (
                <img
                  src={URL.createObjectURL(selfie)}
                  alt="Selfie"
                  className={styles.selfiePreview}
                />
              ) : (
                <div className={styles.selfiePlaceholder}>Upload a Selfie</div>
              )}
            </div>

            <input
              ref={uploadInputRef}
              type="file"
              accept="image/jpeg,image/png"
              hidden
              onChange={handleImage}
            />

            <button
              className={styles.nextBtn}
              onClick={() => uploadInputRef.current.click()}
            >
              Upload Photo
            </button>

            <button
              className={styles.nextBtn}
              disabled={!selfie}
              onClick={() => setStep(4)}
            >
              Next
            </button>
          </>
        )}

        {/* STEP 4 – GOVT ID */}
        {step === 4 && (
          <>
            <select
              className={styles.field}
              value={form.govt_id_type}
              onChange={(e) =>
                setForm({ ...form, govt_id_type: e.target.value })
              }
            >
              <option value="aadhaar">Aadhaar</option>
              <option value="pan">PAN</option>
              <option value="passport">Passport</option>
              <option value="voter">Voter ID</option>
            </select>

            <input
              className={styles.field}
              maxLength={4}
              placeholder="Last 4 digits"
              value={form.govt_id_last4}
              onChange={(e) =>
                setForm({ ...form, govt_id_last4: e.target.value })
              }
            />

            <p className={styles.disclaimer}>
              Please carry the same Govt ID during entry and throughout the
              event.
            </p>

            <button
              className={styles.submitBtn}
              disabled={loading}
              onClick={handleSubmit}
            >
              {loading ? "Generating Pass..." : "Submit Profile"}
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default CreateProfileModal;