import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import styles from "./AnimatedHeading.module.css";

const AnimatedHeading = ({
  text = "Heading",
  width = "70vw",
  duration = 0.8,
  delay = 0.6,
}) => {
  const { ref, inView } = useInView({
    triggerOnce: true,   // 👈 animate only once
    threshold: 0.2,
  });

  return (
    <motion.div
      ref={ref}
      className={styles.outsubheading}
      style={{ width }}
      initial={{ scaleX: 0, opacity: 0 }}
      animate={inView ? { scaleX: 1, opacity: 1 } : {}}   // 👈 stays as-is
      transition={{ duration, ease: "easeInOut" }}
    >
      <motion.span
        initial={{ opacity: 0, x: -50 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}   // 👈 stays visible
        transition={{ delay, duration: 0.6 }}
      >
        {text}
      </motion.span>
    </motion.div>
  );
};

export default AnimatedHeading;
