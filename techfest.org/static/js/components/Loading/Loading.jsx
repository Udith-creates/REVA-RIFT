import React, { useEffect, useRef, useState } from "react";
import styles from "./Loading.module.css";
import loadingAnimation from "./assets/initiatingAnimation.mp4";
import vrHeadset from "./assets/vrHead.png";

const Loading = ({ onFinish, loadTime }) => {
  const videoRef = useRef(null);
  const [fadeOut, setFadeOut] = useState(false);
  const [popout, setPopout] = useState(false);

  useEffect(() => {
    const video = videoRef.current;

    if (video) {
      video.onloadedmetadata = () => {
        const duration = video.duration;
        let playbackRate = duration / (loadTime / 1000);
        if (playbackRate < 0.5) playbackRate = 0.5;
        if (playbackRate > 2) playbackRate = 2;
        video.playbackRate = playbackRate;
        video.play();
      };

      video.onended = () => {
        // Scale up VR headset
        setPopout(true);

        // Fade out entire loader after 1.5s
        setTimeout(() => {
          setFadeOut(true);
        }, 1500);

        // Remove loader after fade-out transition (1s)
        setTimeout(onFinish, 500);
      };
    }

    // Failsafe in case video doesn't load
    const failsafe = setTimeout(() => {
      setFadeOut(true);
      setTimeout(onFinish, 1000);
    }, 15000);

    return () => clearTimeout(failsafe);
  }, [onFinish, loadTime]);

  return (
    <div
      className={`${styles.loaderContainer} ${
        fadeOut ? styles.fadeOut : ""
      }`}
    >
      <div
        className={`${styles.vrWrapper} ${popout ? styles.popout : ""}`}
      >
        <video
          ref={videoRef}
          src={loadingAnimation}
          muted
          playsInline
          className={styles.loaderVideo}
        />
        <img src={vrHeadset} alt="VR Headset" className={styles.vrHeadset} />
      </div>
    </div>
  );
};

export default Loading;
