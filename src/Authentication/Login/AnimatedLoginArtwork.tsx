"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import styles from "./Login.module.scss";

const petraImage = "/Authentication-Images/Login/petra.svg";

export default function AnimatedLoginArtwork() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={styles.loginArtwork}
      initial={{ opacity: 0, x: -32 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0.01 : 1,
        delay: shouldReduceMotion ? 0 : 0.2,
        ease: [0.4, 0, 0.2, 1],
      }}
    >
      <Image
        className={styles.loginArtworkImage}
        src={petraImage}
        width={554}
        height={800}
        priority
        alt="Petra, Jordan"
      />
    </motion.div>
  );
}
