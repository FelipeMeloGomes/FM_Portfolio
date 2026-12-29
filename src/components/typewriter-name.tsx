import { Fragment } from "react";
import { motion, useReducedMotion } from "motion/react";

type Props = {
  text: string;
  className?: string;
  animate?: boolean;
};

export function TypewriterName({ text, className, animate = true }: Props) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion || !animate) {
    return <span className={className}>{text}</span>;
  }

  const words = text.split(" ");
  let index = 0;

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wordIndex) => {
          const letters = Array.from(word).map((char, charIndex) => {
            const delay = 0.15 + index * 0.04;
            index += 1;

            return (
              <motion.span
                key={`${charIndex}-${char}`}
                className="inline-block"
                initial={{ opacity: 0, y: "0.25em" }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay, ease: [0.22, 1, 0.36, 1] }}
              >
                {char}
              </motion.span>
            );
          });

          if (wordIndex < words.length - 1) {
            index += 1;
          }

          return (
            <Fragment key={`word-${wordIndex}`}>
              <span className="inline-block whitespace-nowrap">{letters}</span>
              {wordIndex < words.length - 1 ? " " : null}
            </Fragment>
          );
        })}
      </span>
    </span>
  );
}
