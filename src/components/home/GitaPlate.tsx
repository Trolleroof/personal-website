'use client';

import { useId } from 'react';
import { motion, useReducedMotion } from 'motion/react';

const CX = 110;
const CY = 128;

const SPOKES = Array.from({ length: 12 }, (_, i) => i * 30);
const PETALS = Array.from({ length: 16 }, (_, i) => i * 22.5);
const STARS: readonly { x: number; y: number; r: number; o: number }[] = [
  { x: 34, y: 46, r: 3.2, o: 0.45 },
  { x: 186, y: 54, r: 2.6, o: 0.35 },
  { x: 26, y: 198, r: 2.4, o: 0.32 },
  { x: 194, y: 192, r: 3.4, o: 0.42 },
  { x: 44, y: 332, r: 2.8, o: 0.36 },
  { x: 176, y: 338, r: 2.5, o: 0.34 },
];

function fourPointStar(cx: number, cy: number, r: number): string {
  const m = r * 0.26;
  return `M ${cx} ${cy - r} L ${cx + m} ${cy - m} L ${cx + r} ${cy} L ${cx + m} ${cy + m} L ${cx} ${cy + r} L ${cx - m} ${cy + m} L ${cx - r} ${cy} L ${cx - m} ${cy - m} Z`;
}

export default function GitaPlate({ className }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const reducedMotion = useReducedMotion();
  const glowId = `gita-plate-glow-${uid}`;
  const axisGradId = `gita-axis-grad-${uid}`;

  return (
    <aside className={className} aria-hidden="true">
      <svg
        viewBox="0 0 220 410"
        width="220"
        height="410"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: 'block', width: '100%', height: 'auto' }}
      >
        <defs>
          <linearGradient id={axisGradId} x1={CX} y1="12" x2={CX} y2="412" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#adb9db" stopOpacity="0" />
            <stop offset="18%" stopColor="#adb9db" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#dce5fb" stopOpacity="0.45" />
            <stop offset="88%" stopColor="#adb9db" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#adb9db" stopOpacity="0" />
          </linearGradient>

          <filter id={glowId} x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="2.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Central celestial axis */}
        <line
          x1={CX}
          y1="14"
          x2={CX}
          y2="410"
          stroke={`url(#${axisGradId})`}
          strokeWidth="0.8"
        />

        {/* Ambient astral stars */}
        {STARS.map((st, idx) => (
          <path
            key={idx}
            d={fourPointStar(st.x, st.y, st.r)}
            fill="#cfd9f5"
            fillOpacity={st.o}
          />
        ))}

        {/* Small crescent moon above the Chakra */}
        <path
          d={`M ${CX - 7} 30 A 8 8 0 1 0 ${CX + 7} 30 A 6.2 6.2 0 1 1 ${CX - 7} 30 Z`}
          fill="#adb9db"
          fillOpacity="0.38"
        />

        {/* Outer cosmic orbit (static) */}
        <circle
          cx={CX}
          cy={CY}
          r="78"
          stroke="rgba(182, 196, 236, 0.16)"
          strokeWidth="0.8"
          strokeDasharray="1.5 5.5"
        />
        <circle
          cx={CX}
          cy={CY}
          r="66"
          stroke="rgba(182, 196, 236, 0.24)"
          strokeWidth="0.85"
        />

        {/* Rotating Sudarshana / Kāla-Chakra (12-spoke chariot wheel + 16-petal Vishvarupa lotus) */}
        <g transform={`translate(${CX}, ${CY})`}>
          <motion.g
            animate={reducedMotion ? undefined : { rotate: 360 }}
            transition={
              reducedMotion
                ? undefined
                : { duration: 90, repeat: Infinity, ease: 'linear' }
            }
          >
            {/* 16 lotus petals */}
            {PETALS.map((deg) => (
              <path
                key={`petal-${deg}`}
                d="M 0 -58 C 5.5 -49 5.5 -41 0 -35 C -5.5 -41 -5.5 -49 0 -58 Z"
                transform={`rotate(${deg})`}
                stroke="rgba(173, 185, 219, 0.26)"
                strokeWidth="0.7"
                fill="rgba(173, 185, 219, 0.03)"
              />
            ))}

            {/* 12 chariot-wheel spokes with astral finials */}
            {SPOKES.map((deg) => (
              <g key={`spoke-${deg}`} transform={`rotate(${deg})`}>
                <line
                  x1="0"
                  y1="-15"
                  x2="0"
                  y2="-66"
                  stroke="rgba(196, 210, 248, 0.3)"
                  strokeWidth="0.75"
                />
                <path
                  d="M 0 -72 L 2.2 -66 L 0 -63.5 L -2.2 -66 Z"
                  fill="rgba(218, 228, 252, 0.48)"
                />
              </g>
            ))}

            <circle
              cx="0"
              cy="0"
              r="35"
              stroke="rgba(182, 196, 236, 0.28)"
              strokeWidth="0.8"
            />
            <circle
              cx="0"
              cy="0"
              r="15"
              stroke="rgba(212, 224, 252, 0.42)"
              strokeWidth="0.9"
              fill="rgba(7, 9, 17, 0.75)"
            />
          </motion.g>

          {/* Luminous central bindu & 8-point star */}
          <g filter={`url(#${glowId})`}>
            <path
              d="M 0 -10 L 1.6 -2.4 L 7 -7 L 2.4 -1.6 L 10 0 L 2.4 1.6 L 7 7 L 1.6 2.4 L 0 10 L -1.6 2.4 L -7 7 L -2.4 1.6 L -10 0 L -2.4 -1.6 L -7 -7 L -1.6 -2.4 Z"
              fill="#e2e7f4"
              fillOpacity="0.82"
            />
            <circle cx="0" cy="0" r="2" fill="#070911" />
          </g>
        </g>

        {/* Gāṇḍīva — Arjuna's celestial recurve bow & drawn Divyāstra arrow */}
        <g>
          {/* Recurve bow limbs */}
          <path
            d={`M 36 276 C 48 256 72 248 92 260 C 100 265 106 268 ${CX} 268 C 114 268 120 265 128 260 C 148 248 172 256 184 276`}
            stroke="rgba(210, 222, 250, 0.52)"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          {/* Inner engraved bow bevel */}
          <path
            d={`M 42 277 C 54 261 74 254 92 264 C 100 269 106 271 ${CX} 271 C 114 271 120 269 128 264 C 146 254 166 261 178 277`}
            stroke="rgba(173, 185, 219, 0.22)"
            strokeWidth="0.7"
            strokeLinecap="round"
          />
          {/* Bowstring drawn taut downward */}
          <path
            d={`M 36 276 L ${CX} 324 L 184 276`}
            stroke="rgba(182, 196, 236, 0.26)"
            strokeWidth="0.75"
          />
          {/* Bow tip finials */}
          <circle cx="36" cy="276" r="2" fill="#cfd9f5" fillOpacity="0.65" />
          <circle cx="184" cy="276" r="2" fill="#cfd9f5" fillOpacity="0.65" />

          {/* Divyāstra arrow shaft */}
          <line
            x1={CX}
            y1="224"
            x2={CX}
            y2="334"
            stroke="rgba(226, 231, 244, 0.65)"
            strokeWidth="1.05"
          />
          {/* Lotus-leaf arrowhead pointing up toward the Chakra */}
          <path
            d={`M ${CX} 214 L ${CX + 5.5} 230 L ${CX} 226 L ${CX - 5.5} 230 Z`}
            fill="#e2e7f4"
            fillOpacity="0.82"
          />
          {/* Fletching feathers at the nock */}
          <path
            d={`M ${CX} 322 L ${CX - 6} 331 M ${CX} 326 L ${CX - 5.5} 335 M ${CX} 322 L ${CX + 6} 331 M ${CX} 326 L ${CX + 5.5} 335`}
            stroke="rgba(173, 185, 219, 0.45)"
            strokeWidth="0.85"
            strokeLinecap="round"
          />
        </g>

        {/* Sacred Padma (Lotus) pedestal */}
        <g transform={`translate(${CX}, 386)`}>
          {/* Center petal */}
          <path
            d="M 0 -20 C 7 -11 7 -3 0 2 C -7 -3 -7 -11 0 -20 Z"
            stroke="rgba(196, 210, 248, 0.42)"
            strokeWidth="0.85"
            fill="rgba(173, 185, 219, 0.05)"
          />
          {/* Inner side petals */}
          <path
            d="M -2 1 C -12 -3 -17 -10 -15 -16 C -8 -13 -3 -7 -2 1 Z"
            stroke="rgba(182, 196, 236, 0.34)"
            strokeWidth="0.8"
            fill="rgba(173, 185, 219, 0.03)"
          />
          <path
            d="M 2 1 C 12 -3 17 -10 15 -16 C 8 -13 3 -7 2 1 Z"
            stroke="rgba(182, 196, 236, 0.34)"
            strokeWidth="0.8"
            fill="rgba(173, 185, 219, 0.03)"
          />
          {/* Outer side petals */}
          <path
            d="M -4 2 C -18 2 -27 -3 -29 -9 C -20 -9 -11 -4 -4 2 Z"
            stroke="rgba(173, 185, 219, 0.24)"
            strokeWidth="0.75"
          />
          <path
            d="M 4 2 C 18 2 27 -3 29 -9 C 20 -9 11 -4 4 2 Z"
            stroke="rgba(173, 185, 219, 0.24)"
            strokeWidth="0.75"
          />
          {/* Pedestal hairline */}
          <line
            x1="-46"
            y1="8"
            x2="46"
            y2="8"
            stroke="rgba(182, 196, 236, 0.18)"
            strokeWidth="0.75"
          />
        </g>
      </svg>
    </aside>
  );
}
