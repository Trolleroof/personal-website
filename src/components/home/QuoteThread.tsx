'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import s from './home.module.css';

type QuoteThreadProps = {
  cycleKey: number;
  durationMs: number;
  onComplete: () => void;
};

const VIEW_W = 120;
const VIEW_H = 12;
const Y = VIEW_H / 2;

export default function QuoteThread({
  cycleKey,
  durationMs,
  onComplete,
}: QuoteThreadProps) {
  const doneRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    doneRef.current = false;
    const failSafe = window.setTimeout(() => {
      if (!doneRef.current) {
        doneRef.current = true;
        onCompleteRef.current();
      }
    }, durationMs + 160);

    return () => {
      window.clearTimeout(failSafe);
    };
  }, [cycleKey, durationMs]);

  const triggerComplete = () => {
    if (!doneRef.current) {
      doneRef.current = true;
      onCompleteRef.current();
    }
  };

  const durationSec = durationMs / 1000;

  return (
    <button
      type="button"
      className={s.mythThread}
      onClick={triggerComplete}
      aria-label="Advance to next quote"
      title="Next quote"
    >
      <svg
        className={s.mythThreadSvg}
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        fill="none"
        aria-hidden="true"
      >
        <line
          x1={0}
          y1={Y}
          x2={VIEW_W}
          y2={Y}
          stroke="var(--rule)"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <motion.line
          key={`line-${cycleKey}`}
          x1={0}
          y1={Y}
          x2={VIEW_W}
          y2={Y}
          stroke="var(--accent)"
          strokeOpacity="0.55"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: durationSec, ease: 'linear' }}
          onAnimationComplete={triggerComplete}
        />
      </svg>
    </button>
  );
}
