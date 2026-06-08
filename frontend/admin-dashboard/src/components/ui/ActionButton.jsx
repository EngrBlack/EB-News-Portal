import { motion } from "motion/react";

function ActionButton({ icon, isLoading, text, className }) {
  return (
    <motion.button
      type="submit"
      whileHover={{ scale: 1.01, y: -1 }}
      whileTap={{ scale: 0.98, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      disabled={isLoading}
      className={`btn-primary w-full h-11 ${className}`}
    >
      {isLoading ? icon : text}
    </motion.button>
  );
}

export default ActionButton;
