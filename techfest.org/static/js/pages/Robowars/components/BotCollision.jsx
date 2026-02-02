import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { motion, useAnimationControls } from 'framer-motion';

import leftBotImage from '../assets/LeftBot.png';
import rightBotImage from '../assets/RightBot.png';
import crashImage from '../assets/BotCrash.png';
import BgImg from '../assets/gradBgImg.png'
import TitleText from '../assets/TitleText.png'
import leftBotMobileImage from '../assets/LeftBotMobile.png';
import rightBotMobileImage from '../assets/RightBotMobile.png';
import topFlame from '../assets/topFlame.png'

const titleVariants = {
  hidden: {
    opacity: 0,
    scale: 8,
    filter: "blur(10px)"
  },
  visible: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.5,
      ease: 'easeIn'
    }
  },
  // shaking: {
  //   rotate: shake,
  //   transition: {
  //     rotate: {
  //       duration: 1.2,
  //     }
  //   }
  // }
}

const shakeVariants = {
  initial: {
    x: 0,
    rotate: 0,
    opacity: 0,
  },
  shake: {
    opacity: 1,
    x: [0, -20, 20, -15, 15, -10, 10, -5, 5, 0],
    rotate: [0, -6, 6, -4, 4, -2, 2, 0],
    transition: {
      opacity: { duration: 0 },
      
      duration: 0.7,
      ease: "easeInOut",
    },
  },
};

const shakeVariantsMobile = {
  initial: {
    x: 0,
    rotate: 0,
    opacity: 0,
  },
  shake: {
    opacity: 1,
    x: [0, -10, 10, -5, 5, -3, 3, -2, 2, 0],
    rotate: [0, -3, 3, -2, 2, -1, 1, 0],
    transition: {
      opacity: { duration: 0 },
      
      duration: 0.7,
      ease: "easeInOut",
    },
  },
};

const SceneContainer = styled(motion.div)`
  min-height: 100vh;
  position: relative;
  width: auto;
  height: auto;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f0f0f0;
`;

const TitleImage = styled(motion.img)`
  translate: 0 4rem;
  position: absolute;
  z-index: 40;
  width: 55vw;

  @media (max-width: 1024px) {
    width: 70vw;
    translate: 0 0rem;
  }

  @media (max-width: 768px) {
    width: 70vw;
    translate: 0 1rem;
  }

  @media (max-width: 480px) {
    width: 60vw;
    translate: 0 2rem;
  }
`;

const BotCollider = styled.div`
  position: absolute;
  width: 100vw;
  height: 100vh;

  @media (max-width: 1024px) {
    width: 70vw;
  }

  @media (max-width: 768px) {
    width: 70vw;
  }

  @media (max-width: 480px) {
    width: 50vw;
  }
`;

const Bot = styled(motion.img)`
  position: absolute;
  top: -12%;
  
  height: 130%;

  @media (max-width: 1024px) {
    top: 15%;
    height: 75%;
  }

  @media (max-width: 768px) {
    top: 20%;
    height: 70%;
  }

  @media (max-width: 480px) {
    top: 32%;
    left: -75%;
    height: 39%;
  }
`;

const Crash = styled(motion.img)`
  position: absolute;
  object-cover: fit;
  
  height: 123%;
  z-index: 10;

  @media (max-width: 1024px) {
    width: 740px;
    height: auto;
  }

  @media (max-width: 768px) {
    width: 690px;
    height: auto;
  }

  @media (max-width: 480px) {
    width: 400px;
    height: auto;
  }
`;

// Styled component for the final background overlay
const BackgroundOverlay = styled(motion.img)`
  object-fit: cover;
  position: absolute;
  z-index: 20;
  width: 100vw;

  @media (max-width: 768px) {
    width: 100vw;
  }

  @media (max-width: 480px) {
    width: 430px;
    height: auto;
  }
`;

const FlameImg = styled.img`
  object-fit: cover;
  position: absolute;
  z-index: 21;
  width: 100vw;
  top: 0;

  @media (max-width: 1024px) {
    top: 20vh;
  }

  @media (max-width: 768px) {
    top: 25vh;
  }

  @media (max-width: 480px) {
    top: 35vh;
  }
`;

const BotCollision = () => {
  const [showCollisionElements, setShowCollisionElements] = useState(true);

  const leftBotControls = useAnimationControls();
  const rightBotControls = useAnimationControls();
  const crashControls = useAnimationControls();
  const backgroundControls = useAnimationControls();
  const sceneControls = useAnimationControls();
  const titleControls = useAnimationControls();
  const shakeControls = useAnimationControls();

  const [isMobileView, setIsMobileView] = useState(window.innerWidth <= 480)
  
    useEffect(() => {
      const handleResize = () => {
        setIsMobileView(window.innerWidth <= 480);
      };
  
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }, []);

  useEffect(() => {
    const sequence = async () => {
      await Promise.all([
        isMobileView ? (
          leftBotControls.start({
            x: "-10%",
            transition: { delay:0.1, duration: 0.5, ease: 'easeIn' },
          }),
          rightBotControls.start({
            x: "10%",
            transition: { delay:0.1, duration: 0.5, ease: 'easeIn' },
          })
        ) : (
          leftBotControls.start({
            x: "0",
            transition: { delay:0.3, duration: 0.5, ease: 'easeIn' },
          }),
          rightBotControls.start({
            x: "0",
            transition: { delay:0.3, duration: 0.5, ease: 'easeIn' },
          })
        )
      ]);

      leftBotControls.start({ opacity: 0, transition: { duration: 0.1 } });
      rightBotControls.start({ opacity: 0, transition: { duration: 0.1 } });
      
      crashControls.start({
        opacity: 1,
        scale: 1.1,
        transition: { duration: 0.1 },
      });

      sceneControls.start({
        x: [0, -10, 10, -10, 10, -5, 5, 0],
        y: [0, 5, -5, 5, -5, 2, -2, 0],
        transition: { duration: 0.5, ease: 'easeInOut' },
      });
      
      await new Promise((resolve) => setTimeout(resolve, 600));

      await backgroundControls.start({
        opacity: 1,
        clipPath: 'circle(150% at 50% 50%)',
        transition: { duration: 2, ease: 'easeOut' },
      });

      await titleControls.start("visible");

      shakeControls.start("shake");

    };

    sequence();
  }, [leftBotControls, rightBotControls, crashControls, backgroundControls, sceneControls]);

  return (
    <>
      {
        !isMobileView ? (
          <SceneContainer animate={sceneControls}>
            <TitleImage 
              src={TitleText} 
              alt='International Robowars'
              initial="hidden"
              animate={titleControls}
              variants={titleVariants}
              />
            {showCollisionElements && (
              <>
                <Bot
                  src={leftBotImage}
                  alt="Left Bot"
                  initial={{ x: '-70vw' }} // Start off-screen to the left
                  animate={leftBotControls}
                />
                <Bot
                  src={rightBotImage}
                  alt="Right Bot"
                  initial={{ x: '70vw' }} // Start off-screen to the right
                  animate={rightBotControls}
                />
                <Crash
                  src={crashImage}
                  alt="Bot Crash"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={crashControls}
                />
              </>
            )}

            <BackgroundOverlay
              src={BgImg}
              initial={{
                opacity: 0,
                clipPath: 'circle(0% at 50% 50%)',
              }}
              animate={backgroundControls}
            />
            <FlameImg src={topFlame}/>
            <BackgroundOverlay
            src={BgImg}
            initial='initial'
            variants={shakeVariants}
            animate={shakeControls}
            />
            
          </SceneContainer>
        ) : (
          <SceneContainer animate={sceneControls}>
            <TitleImage 
              src={TitleText} 
              alt='International Robowars'
              initial="hidden"
              animate={titleControls}
              variants={titleVariants}
              />
            {showCollisionElements && (
              <>
                <BotCollider>
                  <Bot
                    src={leftBotMobileImage}
                    alt="Left Bot"
                    initial={{ x: '-100vw' }} // Start off-screen to the left
                    animate={leftBotControls}
                  />
                  <Bot
                    src={rightBotMobileImage}
                    alt="Right Bot"
                    initial={{ x: '100vw' }} // Start off-screen to the right
                    animate={rightBotControls}
                  />
                </BotCollider>
                <Crash
                  src={crashImage}
                  alt="Bot Crash"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={crashControls}
                />
              </>
            )}

            <BackgroundOverlay
              src={BgImg}
              initial={{
                opacity: 0,
                clipPath: 'circle(0% at 50% 50%)',
              }}
              animate={backgroundControls}
            />
            <BackgroundOverlay
            src={BgImg}
            initial='initial'
            variants={shakeVariantsMobile}
            animate={shakeControls}
            />
            <FlameImg src={topFlame}/>
          </SceneContainer>
        )
      }
    </>
  );
};

export default BotCollision;