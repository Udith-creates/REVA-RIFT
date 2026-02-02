import React from "react";
import Card from "./Card";
import styles from "./Card.module.css";
import { motion } from "framer-motion";

const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const Grid = ({ cards }) => {
  return (
    <div className={styles.container}>
      {cards.map((card) => (
        <motion.div
          key={card.workshop_id}
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }} 
          // once: true → animates only first time, 
          // amount: 0.2 → triggers when 20% of card is visible
        >
          <Card card={card} />
        </motion.div>
      ))}
    </div>
  );
};

export default Grid;
