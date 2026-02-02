import React, { useEffect, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";
import axios from "axios";

const QRScanner = () => {
  const scannerRef = useRef(null);
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");
  const [mode, setMode] = useState("SCAN");
  const [scannedDay, setScannedDay] = useState(null);
  const [allowed, setAllowed] = useState(false);

  const startScan = async () => {
    setError("");
    setProfile(null);
    setScannedDay(null);
    setAllowed(false);

    if (scannerRef.current) {
      try {
        await scannerRef.current.stop();
      } catch {}
      scannerRef.current.clear();
      scannerRef.current = null;
    }

    const scanner = new Html5Qrcode("qr-reader");
    scannerRef.current = scanner;

    try {
      await scanner.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: 260 },
        async (decodedText) => {
          try {
            await scanner.stop();
            scanner.clear();
          } catch {}

          // 🔹 QR FORMAT: TFID|day1
          const [tfid, day] = decodedText.trim().split("|");
          setScannedDay(day?.toUpperCase());

          try {
            const res = await axios.get(
              `https://techfest.org/api/scan-profile/${encodeURIComponent(
                tfid
              )}/`
            );

            const profileData = res.data.data ?? res.data.profile;
            if (!profileData) throw new Error();

            const hasAccess =
              profileData.is_vip ||
              (Array.isArray(profileData.days) &&
                profileData.days.includes(day));

            setProfile(profileData);
            setAllowed(hasAccess);
            setMode("RESULT");
          } catch {
            setError("User does not exist");
            setMode("RESULT");
          }
        },
        () => {}
      );
    } catch {
      setError("Camera permission denied");
      setMode("RESULT");
    }
  };

  const backToScanner = () => {
    setProfile(null);
    setError("");
    setScannedDay(null);
    setAllowed(false);
    setMode("SCAN");
  };

  useEffect(() => {
    if (mode === "SCAN") {
      setTimeout(startScan, 0);
    }
  }, [mode]);

  useEffect(() => {
    return () => {
      if (scannerRef.current) {
        scannerRef.current.stop().catch(() => {});
        scannerRef.current.clear();
      }
    };
  }, []);

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>TF Entry Scanner</h1>

        {mode === "SCAN" && (
          <>
            <div style={styles.scannerBox}>
              <div id="qr-reader" style={styles.qrReader} />
            </div>
            <p style={styles.hint}>Align QR inside the box</p>
          </>
        )}

        {mode === "RESULT" && (
          <>
            {profile ? (
              <div
                style={{
                  ...styles.resultCard,
                  borderColor: allowed ? "#22c55e" : "#22c55e",
                }}
              >
                <div
                  style={{
                    ...styles.status,
                    color: allowed ? "#22c55e" : "#22c55e",
                  }}
                >
                  {allowed ? "ENTRY ALLOWED" : "ENTRY ALLOWED"}
                </div>

                {profile.profile_pic && (
                  <img
                    src={profile.profile_pic}
                    alt="Profile"
                    style={styles.avatar}
                  />
                )}

                <h2 style={styles.name}>{profile.name}</h2>

                <div style={styles.row}>
                  <span>TF ID</span>
                  <span>{profile.unique_id}</span>
                </div>

                <div style={styles.row}>
                  <span>Day</span>
                  <span>{scannedDay || "—"}</span>
                </div>

                <div style={styles.row}>
                  <span>College</span>
                  <span>{profile.college || "—"}</span>
                </div>

                <div style={styles.row}>
                  <span>Govt ID</span>
                  <span>
                    {profile.govt_id_type?.toUpperCase()} • ****
                    {profile.govt_id_last4}
                  </span>
                </div>

                {/* <div style={styles.row}>
                  <span>Reason of Attending</span>
                  <span>
                    {profile.govt_id_type?.toUpperCase()} • ****
                    {profile.govt_id_last4}
                  </span>
                </div> */}

                {profile.is_vip && (
                  <div style={styles.vipBadge}>⭐ VIP ACCESS</div>
                )}
              </div>
            ) : (
              <div style={styles.errorBox}>❌ {error}</div>
            )}

            <button style={styles.secondaryBtn} onClick={backToScanner}>
              🔄 Scan Next Person
            </button>
          </>
        )}
      </div>
    </div>
  );
};

/* ---------------- STYLES ---------------- */

const styles = {
  page: {
    minHeight: "100vh",
    background: "#0b0f1a",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    color: "#fff",
  },
  card: {
    width: "100%",
    maxWidth: 420,
    background: "#111827",
    borderRadius: 16,
    padding: 20,
    textAlign: "center",
  },
  title: { fontSize: 22, marginBottom: 16 },
  scannerBox: {
    border: "2px dashed #334155",
    borderRadius: 12,
    padding: 8,
  },
  qrReader: { width: "100%" },
  hint: { color: "#94a3b8", fontSize: 13 },
  resultCard: {
    border: "2px solid",
    borderRadius: 14,
    padding: 16,
  },
  status: { fontWeight: 700, marginBottom: 8 },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: "50%",
    border: "2px solid #22c55e",
    margin: "10px auto",
  },
  name: { fontSize: 20, margin: "10px 0" },
  row: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: 8,
    color: "#cbd5f5",
  },
  vipBadge: {
    marginTop: 12,
    background: "#f5c542",
    color: "#000",
    padding: "6px 12px",
    borderRadius: 20,
    fontWeight: 600,
    display: "inline-block",
  },
  secondaryBtn: {
    marginTop: 16,
    width: "100%",
    padding: 12,
    background: "#1f2937",
    border: "1px solid #374151",
    borderRadius: 10,
    color: "#fff",
  },
  errorBox: {
    background: "#3f1d1d",
    border: "1px solid #ef4444",
    color: "#fecaca",
    padding: 16,
    borderRadius: 12,
  },
};

export default QRScanner;
