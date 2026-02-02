import React from "react";
import styles from "./SidebarRight.module.css";
import {
  FaInstagram,
  FaLinkedin,
  FaTwitter,
  FaFacebook,
  FaYoutube,
  FaDiscord,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaWhatsapp } from "react-icons/fa6";

const SidebarRight = () => {
  return (
    <div className={styles.sidebar}>
      <a
        href="https://www.instagram.com/techfest_iitbombay/"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.icon}
      >
        <FaInstagram />
        {/* <span>Instagram</span> */}
      </a>
      <a
        href="https://www.linkedin.com/company/techfest"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.icon}
      >
        <FaLinkedin />
        {/* <span>LinkedIn</span> */}
      </a>
      <a
        href="https://youtube.com/@techfestiitbombay_youtube"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.icon}
      >
        <FaYoutube />
        {/* <span>YouTube</span> */}
      </a>
      <a
        href="https://x.com/Techfest_IITB"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.icon}
      >
        <FaXTwitter />

        {/* <span>Twitter</span> */}
      </a>
      <a
        href="https://www.facebook.com/iitbombaytechfest/"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.icon}
      >
        <FaFacebook />
        {/* <span>Facebook</span> */}
      </a>

      <a
        href="https://discord.gg/E2q9rbtp"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.icon}
      >
        <FaDiscord />
        {/* <span>Discord</span> */}
      </a>

      <a
        href="https://whatsapp.com/channel/0029VaqxA9IAjPXM1339Pv41"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.icon}
      >
        <FaWhatsapp />
        {/* <span>Discord</span> */}
      </a>
    </div>
  );
};

export default SidebarRight;
