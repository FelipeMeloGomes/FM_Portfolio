import { motion, useReducedMotion } from "motion/react";

type Square = {
  col: number;
  row: number;
  delay: number;
  duration: number;
};

const GRID = 72;

const SQUARES: Square[] = [
  { col: 1, row: 1, delay: 0, duration: 7 },
  { col: 4, row: 0, delay: 1.8, duration: 8 },
  { col: 7, row: 2, delay: 0.9, duration: 6.5 },
  { col: 10, row: 1, delay: 3.2, duration: 7.5 },
  { col: 13, row: 0, delay: 2.4, duration: 8.5 },
  { col: 16, row: 2, delay: 1.1, duration: 7 },
  { col: 3, row: 3, delay: 4.1, duration: 9 },
  { col: 6, row: 4, delay: 2.9, duration: 7.2 },
  { col: 9, row: 3, delay: 5, duration: 8 },
  { col: 12, row: 4, delay: 0.4, duration: 6.8 },
  { col: 15, row: 3, delay: 3.8, duration: 9.2 },
  { col: 18, row: 1, delay: 5.6, duration: 7.8 },
  { col: 2, row: 5, delay: 6.2, duration: 8.4 },
  { col: 8, row: 5, delay: 1.5, duration: 7.6 },
  { col: 14, row: 5, delay: 4.7, duration: 8.8 },
];

export function HeroBackground() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,#000_0%,transparent_88%)]"
    >
      <div className="absolute inset-0 opacity-[0.55] [background-image:linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [background-size:72px_72px]" />
      {reduceMotion
        ? null
        : SQUARES.map((square, index) => (
            <motion.span
              key={index}
              className="hero-square"
              style={{
                left: square.col * GRID,
                top: square.row * GRID,
                width: GRID,
                height: GRID,
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0.85, 0] }}
              transition={{
                duration: square.duration,
                delay: square.delay,
                repeat: Infinity,
                ease: "easeInOut",
                times: [0, 0.18, 0.45, 0.7],
              }}
            />
          ))}
    </div>
  );
}
