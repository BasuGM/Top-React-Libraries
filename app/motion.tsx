import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
export default function Motion() {
  const [on, set] = useState(false),
    reduced = useReducedMotion();
  return (
    <motion.button
      className="pill"
      animate={{ x: on ? 80 : 0 }}
      transition={{ duration: reduced ? 0 : 0.35 }}
      onClick={() => set(!on)}
    >
      Move
    </motion.button>
  );
}
