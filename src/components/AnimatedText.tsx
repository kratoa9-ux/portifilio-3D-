import React, { useMemo, useRef } from 'react';
import { motion, MotionValue, useScroll, useTransform } from 'motion/react';

interface AnimatedCharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function AnimatedChar({ char, progress, range }: AnimatedCharProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span className="opacity-0 select-none" aria-hidden="true">
        {char}
      </span>
      <motion.span
        style={{ opacity }}
        className="absolute inset-0"
      >
        {char}
      </motion.span>
    </span>
  );
}

export interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

export function AnimatedText({ text, className = '', style }: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words = useMemo(() => {
    const rawWords = text.split(' ');
    const totalChars = text.length;
    let cursor = 0;

    return rawWords.map((word, wordIdx) => {
      const chars = Array.from(word).map((char) => {
        const start = cursor / totalChars;
        cursor += 1;
        const end = cursor / totalChars;
        return { char, start, end };
      });
      // Advance cursor for the trailing space if not last word
      if (wordIdx < rawWords.length - 1) {
        cursor += 1;
      }
      return { word, chars };
    });
  }, [text]);

  return (
    <p ref={containerRef} className={className} style={style}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((wordObj, wIdx) => (
          <React.Fragment key={`${wordObj.word}-${wIdx}`}>
            <span className="inline-block whitespace-nowrap">
              {wordObj.chars.map((c, cIdx) => (
                <AnimatedChar
                  key={`${wIdx}-${cIdx}`}
                  char={c.char}
                  progress={scrollYProgress}
                  range={[c.start, c.end]}
                />
              ))}
            </span>
            {wIdx < words.length - 1 ? ' ' : null}
          </React.Fragment>
        ))}
      </span>
    </p>
  );
}
