import React from "react";
import styles from "./EntryPass.module.css";
import techfestLogo from "../assets/TFLogo.png";
import { UserAuth } from "./../../../context/AuthContext";

const EntryPass = ({ profile, day }) => {
  if (!profile || !day) return null;

  const { user, googleSignIn } = UserAuth();
  const isVIP = Boolean(profile.is_vip);

  const dayTheme = {
    day0: { color: "#C2410C", label: "21 Dec" }, // Orange/Rust
    day1: { color: "#1E3A8A", label: "22 Dec" }, // Deep Blue
    day2: { color: "#15803D", label: "23 Dec" }, // Forest Green
    day3: { color: "#7F1D1D", label: "24 Dec" }, // Maroon
  };

  const themeColor = dayTheme[day]?.color || "#38bdf8";
  const dayLabel = dayTheme[day]?.label || day.toUpperCase();

  const downloadPass = async () => {
    // Check if user is signed in
    if (!user) {
      try {
        await googleSignIn();
      } catch (error) {
        console.error("Sign-in failed:", error);
        return;
      }
    }
    const win = window.open("", "_blank", "width=420,height=720");

    if (!win) return;

    win.document.write(`
      <html>
        <head>
          <title>${dayLabel} Entry Pass</title>
          <style>
            body {
              background:#0f172a;
              display:flex;
              justify-content:center;
              padding:20px;
              font-family: Candara, Calibri, Segoe UI, Arial;
            }

            @media print {
              * {
                -webkit-print-color-adjust: exact !important;
                print-color-adjust: exact !important;
              }
            }

            .pass {
              width:360px;
              background:#020617;
              color:#e5e7eb;
              border:3px solid ${themeColor};
              box-shadow: 0 0 30px ${themeColor}55;
            }

            .logo {
              height:80px;
              display:block;
              margin:18px auto;
            }

            .body {
              padding:18px;
              text-align:center;
            }

            .avatar {
              width:90px;
              height:90px;
              border-radius:50%;
              border:3px solid ${themeColor};
              object-fit:cover;
            }

            .name {
              color:${themeColor};
              font-size:18px;
              margin-top:10px;
              font-weight:bold;
            }

            .tfid {
              font-size:13px;
              color:${themeColor};
            }

            .day {
              margin-top:6px;
              font-size:13px;
              font-weight:bold;
              color:${themeColor};
            }

            .meta {
              font-size:12px;
              color:#94a3b8;
              margin:10px 0;
            }

            .qr {
              background:#fff;
              padding:10px;
              border-radius:12px;
              display:inline-block;
              margin-top:10px;
            }

            .vip {
              color:#f5c542;
              font-size:18px;
              margin-top:10px;
              font-weight:bold;
              text-align:center;
            }

            .footer {
              text-align:center;
              font-size:11px;
              padding:10px;
              border-top:1px solid #1e293b;
              color:#94a3b8;
            }

            
.vip-notes {
  margin-top: 10px;
  font-size: 12px;
  color: #f63206;
  text-align: left;
}

.vip-notes ul {
  padding-left: 16px;
  margin: 0;
}

.vip-notes li {
  margin-bottom: 4px;
  line-height: 1.4;
}

          </style>
        </head>

        <body>
          <div class="pass">
            <img src="${techfestLogo}" class="logo" />
            ${
              isVIP
                ? `
      <div class="vip">⭐ VIP ACCESS</div>`
                : `<div class="meta" style="color:#fca5a5">
        .
      </div>`
            }

            <div class="body">
              <img src="${profile.profile_pic}" class="avatar" />

              <div class="name">${profile.name}</div>
              <div class="tfid">${profile.unique_id}</div>
              <div class="day">${dayLabel} ACCESS</div>

              <div class="meta">
                ${(profile.govt_id_type || "").toUpperCase()} • ****${
      profile.govt_id_last4
    }
              </div>

              <div class="qr">
                <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${
                  profile.unique_id
                }|${day}" />
              </div>

              
               ${
                 isVIP
                   ? `
      <div class="vip-notes">
        <ul>
          <li>Valid for expedited entry and exit through the main gates</li>
          <li>Grants priority access to exhibitions, lectures, TechConnect sessions.</li>
          <li>This VIP pass does <b>not</b> grant access to night events</li>
          <li>Misuse of this pass may result in revocation of privileges</li>
        </ul>
      </div>
    `
                   : `<div class="meta" style="color:#fca5a5">
        Carry original Govt ID for verification
      </div>`
               }

            </div>

            <div class="footer">TECHFEST 2025 • IIT BOMBAY</div>
          </div>
        </body>
      </html>
    `);

    win.document.close();
    win.focus();
    setTimeout(() => win.print(), 700);
  };

  return (
    <button
      onClick={downloadPass}
      className={styles.downloadBtn}
      style={{ borderColor: themeColor, color: themeColor }}
    >
      {dayLabel} Pass
    </button>
  );
};

export default EntryPass;