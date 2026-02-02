import React from "react";
import Typewriter from "typewriter-effect";
import styles from "./TypingText.module.css";

const TypingText = ({ text, className = "", delay = 50 }) => {
  return (
    <div className={`${styles.typingContainer} ${className}`}>
      <Typewriter
        options={{
          strings: text,
          autoStart: true,
          delay: delay,
          pauseFor: 999999, // prevent deleting
          cursor: "_",
        }}
      />
    </div>
  );
};

export default TypingText;
