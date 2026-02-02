import React, { useState } from 'react';
import styles from './AvatarModal.module.css';

export default function AvatarModal({ avatars, onClose, onSelect }) {
  const [isClosing, setIsClosing] = useState(false);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
    }, 300); // match CSS animation duration
  };

  const handleAvatarClick = (index) => {
    setIsClosing(true);
    setTimeout(() => {
      onSelect(index); // sets avatar and closes modal
    }, 300); // match CSS animation duration
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={`${styles.modalContent} ${isClosing ? styles.modalClose : styles.modalOpen}`}>
        <h2>Select Your Avatar</h2>
        <div className={styles.avatarGrid}>
          {avatars.map((avatar, index) => (
            <div key={index} className={styles.avatarOption} onClick={() => handleAvatarClick(index)}>
              <div className={styles.avatarWrapper}>
                <img src={avatar.thumb} alt={`Avatar ${index}`} />
                <span className={styles.avatarLabel}>Avatar {index + 1}</span>
              </div>
            </div>
          ))}
        </div>
        <button className={styles.closeBtn} onClick={handleClose}>Close</button>
      </div>
    </div>
  );
}
