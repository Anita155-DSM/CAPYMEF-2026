import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useSpring } from "motion/react";

const OFFSETS = {
  up: { y: 28, x: 0 },
  down: { y: -28, x: 0 },
  left: { x: 28, y: 0 },
  right: { x: -28, y: 0 },
  none: { x: 0, y: 0 },
};

export function MotionReveal({
  children,
  className = "",
  delay = 0,
  duration = 0.6,
  direction = "up",
  once = true,
  amount = 0.15,
}) {
  const reduce = useReducedMotion();
  const offset = OFFSETS[direction] || OFFSETS.up;

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedCounter({ target, prefix = "", suffix = "", durationMs = 1400 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  const [valor, setValor] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setValor(target);
      return;
    }

    let rafId;
    const inicio = performance.now();

    const tick = (ahora) => {
      const progreso = Math.min((ahora - inicio) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progreso, 3);
      setValor(Math.round(eased * target));
      if (progreso < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, durationMs, reduce]);

  return (
    <span ref={ref}>
      {prefix}
      {valor}
      {suffix}
    </span>
  );
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });
  const reduce = useReducedMotion();

  if (reduce) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-linear-to-r from-primary via-[#4EA8DE] to-teal pointer-events-none"
      style={{ scaleX }}
    />
  );
}
