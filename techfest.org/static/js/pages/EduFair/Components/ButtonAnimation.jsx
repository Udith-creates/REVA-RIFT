import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { motion, useAnimationControls } from 'framer-motion'

import bottomRightCorner from '../assets/bottomRightCorner.svg'
import topLeftCorner from '../assets/topLeftCorner.svg'

const clippedPath = "polygon(300px 0%, calc(100% - 0px) 0%, 100% 0px, 100% calc(100% - 15px), calc(100% - 200px) 100%, 00px 100%, 0% calc(100% - 0px), 0% 15px)";
const normalPath = "polygon(17.5px 0%, calc(100% - 15px) 0%, 100% 15px, 100% calc(100% - 15px), calc(100% - 15px) 100%, 15px 100%, 0% calc(100% - 15px), 0% 17.5px)";

const clippedPathMobile = "polygon(300px 0%, calc(100% - 0px) 0%, 100% 0px, 100% calc(100% - 15px), calc(100% - 200px) 100%, 00px 100%, 0% calc(100% - 0px), 0% 15px)";
const normalPathMobile = "polygon(8px 0%, calc(100% - 8px) 0%, 100% 8px, 100% calc(100% - 8px), calc(100% - 8px) 100%, 8px 100%, 0% calc(100% - 8px), 0% 8px)";

const totalDuration = 1.7; // 0.5s for entry + 1.2s for opening animation

// [Start, End of Fade-in, Criss-Cross, Pause End, Final]
const animationTimes = [0, 0.29, 0.43, 0.68, 1];

const backgroundVariants = {
    hidden: {
        opacity: 0,
        scaleX: 0,
        y: 50,
        clipPath: clippedPath,
    },
    visible: {
        opacity: [0, 1, 1, 1, 1],
        scaleX: [0, 0, 0.1, 0.1, 1],
        clipPath: [
            clippedPath,
            clippedPath,
            clippedPath,
            clippedPath,
            normalPath,
        ],
        y: [50, 0, 0, 0, 0],
        transition: {
            duration: totalDuration,
            times: animationTimes,
            ease: "easeInOut",
        },
    },
};

const backgroundVariantsMobile = {
    hidden: {
        opacity: 0,
        scaleX: 0,
        y: 50,
        clipPath: clippedPathMobile,
    },
    visible: {
        opacity: [0, 1, 1, 1, 1],
        scaleX: [0, 0, 0.1, 0.1, 1],
        clipPath: [
            clippedPathMobile,
            clippedPathMobile,
            clippedPathMobile,
            clippedPathMobile,
            normalPathMobile,
        ],
        y: [50, 0, 0, 0, 0],
        transition: {
            duration: totalDuration,
            times: animationTimes,
            ease: "easeInOut",
        },
    },
};

const textVariants = {
    hidden: {
        opacity: 0,
    },
    visible: {
        // Text remains invisible until the very last stage
        opacity: [0, 0, 0, 0, 1],
        transition: {
            duration: totalDuration,
            times: animationTimes,
            ease: "easeIn",
        },
    },
};

const leftCornerVariants = {
    hidden: {
        opacity: 0,
        left: '50%',
        y: 50,
    },
    visible: {
        opacity: [0, 1, 1, 1, 1],
        left: ['50%', '50%', '45%', '45%', '0%'],
        y: [50, 0, 0, 0, 0],
        transition: {
            duration: totalDuration,
            times: animationTimes,
            ease: 'easeInOut',
        },
    },
};

const rightCornerVariants = {
    hidden: {
        opacity: 0,
        right: '50%',
        y: 50,
    },
    visible: {
        opacity: [0, 1, 1, 1, 1],
        right: ['50%', '50%', '45%', '45%', '0%'],
        y: [50, 0, 0, 0, 0],
        transition: {
            duration: totalDuration,
            times: animationTimes,
            ease: 'easeInOut',
        },
    },
};

const ButtonAnimation = ({ text, onClick }) => {
    const [isMobileView, setIsMobileView] = useState(window.innerWidth <= 480)

    useEffect(() => {
        const handleResize = () => {
            setIsMobileView(window.innerWidth <= 480);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <>
            {!isMobileView ? (
                <RegisterButton
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "0px 0px -100px 0px" }}
                    onClick={onClick}
                >
                    <ButtonBg variants={backgroundVariants}></ButtonBg>
                    <LeftCornerLine src={topLeftCorner} variants={leftCornerVariants}></LeftCornerLine>
                    <RightCornerLine src={bottomRightCorner} variants={rightCornerVariants}></RightCornerLine>
                    <ButtonText variants={textVariants}>
                        {text}
                    </ButtonText>
                </RegisterButton>
            ) : (
                <RegisterButton
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "0px 0px -100px 0px" }}
                    onClick={onClick}
                >
                    <ButtonBg variants={backgroundVariantsMobile}></ButtonBg>
                    <LeftCornerLine src={topLeftCorner} variants={leftCornerVariants}></LeftCornerLine>
                    <RightCornerLine src={bottomRightCorner} variants={rightCornerVariants}></RightCornerLine>
                    <ButtonText variants={textVariants}>
                        {text}
                    </ButtonText>
                </RegisterButton>
            )}
        </>
    )
}

export default ButtonAnimation;

const RegisterButton = styled(motion.button)`
  transform-origin: center;
  position: fixed;
  top: 500px;
  left: 40vw;

  display: flex;
  justify-content: center;
  align-items: center;

  z-index: 30;

  padding: 0px 45px;
  background-color: #09090901;
  // backdrop-filter: blur(2px);
  // filter: drop-shadow(0px 4px 20px #1F26871a);
  // box-shadow: inset 0 0 16px 0 #ffffff26;

  border: none;
  cursor: pointer;
  outline: none;
  // clip-path: polygon(17.5px 0%, calc(100% - 15px) 0%, 100% 15px, 100% calc(100% - 15px), calc(100% - 15px) 100%, 15px 100%, 0% calc(100% - 15px), 0% 16.5px);

  &:hover {

  }

  @media (max-width: 1024px) {
    top: 75vh;
  }

  @media (max-width: 480px) {
    padding: 0px 40px;
    top: 33vh;
    // clip-path: polygon(17.5px 0%, calc(100% - 15px) 0%, 100% 15px, 100% calc(100% - 15px), calc(100% - 15px) 100%, 15px 100%, 0% calc(100% - 15px), 0% 16.5px);
    width: 50%;
    height: auto;
  }
`;

const LeftCornerLine = styled(motion.img)`
  position: absolute;
  top: 0;
  left: 0;
  filter: drop-shadow(0px 0px 4px #fff);
  translate: -4px -4px;

  @media (max-width: 480px) {
    width: 11%;
    translate: -1.5px -1.5px;
  }


  // &::before {
  //   content: '';
  //   position: absolute;
  //   top: 0;
  //   left: 0;
  //   width: 25px;
  //   height: 45px;
  //   border-top: 3px solid white;
  //   border-left: 3px solid white;
  //   background: linear-gradient(135deg, transparent 0%, transparent 10%, white 10%, white 20%, transparent 20%, transparent 100%);
  // }
`;

const RightCornerLine = styled(motion.img)`
  position: absolute;
  bottom: 0;
  right: 0;
  filter: drop-shadow(0px 0px 4px #fff);
  translate: 4px 4px;

  @media (max-width: 480px) {
    width: 11%;
    translate: 1.5px 1.5px;
  }


  // &::after {
  //   content: '';
  //   position: absolute;
  //   bottom: 0;
  //   right: 0;
  //   width: 25px;
  //   height: 45px;
  //   border-bottom: 3px solid white;
  //   border-right: 3px solid white;
  //   background: linear-gradient(135deg, transparent 0%, transparent 80%, white 80%, white 90%, transparent 90%, transparent 100%);
  // }
`;

const ButtonBg = styled(motion.div)`
  position: absolute;
  width: 100%;
  height: 100%;

  backdrop-filter: blur(2px);
  background-color: #0091FF14;
  filter: drop-shadow(0px 4px 20px #1F26871a); /* soft red glow */
  box-shadow: inset 0 0 16px 0 #ffffff26;
  z-index: -1;
  // clip-path: polygon(17.5px 0%, calc(100% - 15px) 0%, 100% 15px, 100% calc(100% - 15px), calc(100% - 15px) 100%, 15px 100%, 0% calc(100% - 15px), 0% 17.5px);
`;

const ButtonText = styled(motion.h1)`
  position: relative;
  font-size: 30px;
  font-weight: 700;
  color: #fff;
  font-family: 'Kensmark.03';
  pointer-events: none;

  @media (max-width: 1024px) {
    font-size: 24px;
  }

  @media (max-width: 480px) {
    font-size: 10px;
  }
`;
