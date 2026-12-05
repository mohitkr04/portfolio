import { motion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 right-0 left-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-blue-500 via-violet-500 to-teal-400 shadow-[0_0_14px_rgba(59,130,246,0.7)]"
      aria-hidden="true"
    />
  );
}
