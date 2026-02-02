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

const CommitteePopUp = ({ title, agenda, content, onClose }) => {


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
        <hr />
        <Title>Agenda</Title>
        <Content>{agenda}</Content>
      </Box>
    </Overlay>
  );
};

export default CommitteePopUp;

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
  width: 55%;
  border: 1px solid black;
  background: linear-gradient(225deg, #00123a90, rgba(0, 0, 0, 0.5));
  backdrop-filter: blur(10px);
  border-radius: 50px;
  padding: 2.5rem;
  color: white;
  text-align: center;

  @media (max-width: 480px){
    padding: 1rem;
    margin: 0 1rem 0 1rem;
  }
`;

const Title = styled.h2`
  margin-top: 0;
  font-size: 40px;
  margin-bottom: 0.2rem;

  @media (max-width: 480px) {
    font-size: 24px;
  }
`;

const Content = styled.p`
  margin-bottom: 0;
  margin-top: 0.2rem;
  font-size: 20px;
  line-height: 1.6;

  @media (max-width: 480px) {
    font-size: 12px;
    line-height: 1.2;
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

const RegisterButton = styled.button`
    padding: 1rem;
    margin-top: 1rem;
    background: none;
    color: white;
    font-size: 20px;
    border: 2px solid white;

    &:hover {
        cursor: pointer;
    }

    @media (max-width: 480px) {
      font-size: 14px;
      padding: 0.6rem;
    }
`;