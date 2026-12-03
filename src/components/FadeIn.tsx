import React from 'react';
import { motion } from 'motion/react';

type SupportedTag = 'div' | 'section' | 'header' | 'p' | 'h1' | 'h2' | 'span' | 'article';

const MOTION_ELEMENTS = {
  div: motion.create('div'),
  section: motion.create('section'),
  header: motion.create('header'),
  p: motion.create('p'),
  h1: motion.create('h1'),
  h2: motion.create('h2'),
  span: motion.create('span'),
  article: motion.create('article'),
} as const;

export interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  scale?: number;
  className?: string;
  style?: React.CSSProperties;
  as?: SupportedTag;
  /** When provided, gates reveal directly via animate state instead of whileInView */
  animateWhen?: boolean;
}

export function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  scale = 1,
  className = '',
  style,
  as = 'div',
  animateWhen,
}: FadeInProps) {
  const Component = MOTION_ELEMENTS[as];
  const hiddenState = { opacity: 0, x, y, scale };
  const visibleState = { opacity: 1, x: 0, y: 0, scale: 1 };

  if (animateWhen !== undefined) {
    return (
      <Component
        initial={hiddenState}
        animate={animateWhen ? visibleState : hiddenState}
        transition={{
          duration,
          delay: animateWhen ? delay : 0,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={className}
        style={style}
      >
        {children}
      </Component>
    );
  }

  return (
    <Component
      initial={hiddenState}
      whileInView={visibleState}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
      style={style}
    >
      {children}
    </Component>
  );
}
