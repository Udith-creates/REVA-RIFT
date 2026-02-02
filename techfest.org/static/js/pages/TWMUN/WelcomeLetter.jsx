import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const boxVariants = {
  hidden: {
    y: '-50px',
    opacity: 0,
  },
  visible: {
    y: '0',
    opacity: 1,
    transition: { duration: 0.3, ease: 'easeOut' },
  },
};

const WC = ({ title, content, onClose }) => {


  return (
    <Overlay onClick={onClose}
      variants={backdropVariants}
      initial="hidden"
      animate="visible"
      exit="hidden">
      <Box onClick={(e) => e.stopPropagation()}
        variants={boxVariants}
      >
        <CloseButton onClick={onClose}>&times;</CloseButton>
        <Title>{title}</Title>
        <Content>{content}</Content>
        <SecGrid>
          <SecItems>
            <h2>Pratyush Dugar</h2>
            <h2>Advisory Board</h2>
          </SecItems>
          <SecItems>
            <h2>Adam Mamode</h2>
            <h2>Advisory Board</h2>
          </SecItems>
          <SecItems>
            <h2>Kritika Kumari</h2>
            <h2>Secretary General</h2>
          </SecItems>
        </SecGrid>
      </Box>
    </Overlay>
  );
};

export default WC;

const Overlay = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const Box = styled(motion.div)`
  position: relative;
  max-width: 1100px;
  width: 90%;
  border: 1px solid black;
  background: linear-gradient(225deg, #00123a90, rgba(0, 0, 0, 0.5));
  backdrop-filter: blur(10px);
  border-radius: 50px;
  padding: 2.5rem;
  color: white;
  text-align: center;

  @media (max-width: 1024px){
    padding: 1.5rem;
    margin: 1rem 2rem;
  }

  @media (max-width: 480px){
    padding: 0.5rem;
    margin: 0rem 1rem;
  }
`;

const Title = styled.h2`
  margin-top: 0;
  font-size: 40px;
  margin-bottom: 1rem;

  @media (max-width: 480px) {
    font-size: 24px;
  }
`;

const Content = styled.p`
  margin-bottom: 0;
  font-size: 20px;
  line-height: 1.6;

  @media (max-width: 1024px) {
    font-size: 17px;
    line-height: 1.4;
  }

  @media (max-width: 480px) {
    font-size: 12px;
    line-height: 1.2;
  }
`;

const SecGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(3, 1fr);

`;

const SecItems = styled.div`
    display: flex;
    margin-top: 1rem;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    h2 {
      font-size: 20px;
      margin: 5px;


      @media (max-width: 1024px) {
        font-size: 17px;
        font-weight: 500;
        line-height: 1.2;
      }
      
      @media (max-width: 480px) {
        font-size: 12px;
        font-weight: 200;
        line-height: 1.2;
      }
    }
`;

const CloseButton = styled.button`
  position: absolute;
  top: 15px;
  right: 20px;
  background: none;
  border: none;
  color: white;
  font-size: 2rem;
  cursor: pointer;
  line-height: 1;

  &:hover {
    opacity: 0.7;
  }
`;