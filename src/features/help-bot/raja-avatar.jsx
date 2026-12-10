'use client';

import { useId, useState } from 'react';
import Image from 'next/image';
import { Box } from '@mui/material';
import { keyframes } from '@mui/system';
import { brand as b } from '@/app/theme';

// The help chat's face: a proud Raja with a crown, mustache and beard.
// The real picture lives at public/images/help-raja.jpg (square, face in the
// middle). It sits in a round badge with a gold ring, breathes slowly, and a
// light sweep passes over it now and then; `active` (the bot is searching)
// adds a pulsing gold glow. Until that file exists, or if it fails to load,
// the drawn Raja below stands in. Decorative only (aria-hidden): the button
// and the panel title already say what it is.

// TODO before release: help-raja.jpg is a watermarked Adobe Stock preview
// (image 1023109101, cropped from karna_avatar.jpg). Replace it with the
// licensed copy, cropped the same way, before this goes live.
export const RAJA_PHOTO = '/images/help-raja.jpg';

const breathe = keyframes`
    0%, 100% { transform: scale(1.04); }
    50% { transform: scale(1.1) translateY(-1.5%); }
`;
const sweep = keyframes`
    0%, 70% { transform: translateX(-120%) rotate(20deg); }
    100% { transform: translateX(120%) rotate(20deg); }
`;
const glow = keyframes`
    0%, 100% { box-shadow: 0 0 0 0 rgba(255,201,77,0.55); }
    50% { box-shadow: 0 0 0 6px rgba(255,201,77,0); }
`;

const SKIN = '#D9A06E';
const SKIN_SHADE = '#C08455';
const HAIR = '#1E110A';
const BEARD = '#3D2618';
const ROBE = '#8E1B2E';
const GOLD_DARK = '#D9A21F';

export default function RajaAvatar({ size = 40, active = false }) {
    const [failed, setFailed] = useState(false);
    if (failed) return <RajaDrawing size={size} />;
    const ring = Math.max(2, Math.round(size / 22));
    return (
        <Box
            aria-hidden
            sx={{
                position: 'relative', width: size, height: size, flexShrink: 0,
                borderRadius: '50%', overflow: 'hidden', bgcolor: b.graphite,
                border: `${ring}px solid ${b.gold}`, boxSizing: 'border-box',
                ...(active && { animation: `${glow} 1.4s ease-in-out infinite` }),
                '& img': { objectFit: 'cover', objectPosition: 'center 30%', animation: `${breathe} 6s ease-in-out infinite` },
                '&::after': {
                    content: '""', position: 'absolute', inset: '-20%', pointerEvents: 'none',
                    background: 'linear-gradient(90deg, transparent 35%, rgba(255,236,180,0.45) 50%, transparent 65%)',
                    animation: `${sweep} 7s ease-in-out infinite`,
                },
                '@media (prefers-reduced-motion: reduce)': { animation: 'none', '& img': { animation: 'none' }, '&::after': { display: 'none' } },
            }}
        >
            <Image src={RAJA_PHOTO} alt="" fill sizes={`${size}px`} onError={() => setFailed(true)} />
        </Box>
    );
}

function RajaDrawing({ size }) {
    const clip = useId();
    return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden focusable="false" style={{ display: 'block', flexShrink: 0 }}>
            <defs>
                <clipPath id={clip}>
                    <circle cx="32" cy="32" r="31" />
                </clipPath>
            </defs>

            <circle cx="32" cy="32" r="31" fill={b.graphite} />

            <g clipPath={`url(#${clip})`}>
                {/* Royal robe with a gold collar */}
                <path d="M6 66 C8 54 19 49 32 49 C45 49 56 54 58 66 Z" fill={ROBE} />
                <path d="M17 54 C22 51 27 50.5 32 50.5 C37 50.5 42 51 47 54" fill="none" stroke={b.gold} strokeWidth="2.2" strokeLinecap="round" />
                <circle cx="32" cy="58" r="2" fill={b.gold} />

                {/* Ears */}
                <ellipse cx="19" cy="33" rx="2.6" ry="3.6" fill={SKIN_SHADE} />
                <ellipse cx="45" cy="33" rx="2.6" ry="3.6" fill={SKIN_SHADE} />
                <circle cx="19" cy="37.5" r="1.2" fill={b.gold} />
                <circle cx="45" cy="37.5" r="1.2" fill={b.gold} />

                {/* Face */}
                <ellipse cx="32" cy="33" rx="13" ry="15" fill={SKIN} />

                {/* Sideburns running into the beard */}
                <path d="M19.4 27 C19 31 19.2 34 20.2 36.5 L22 36 C21.4 33 21.4 30 21.8 26.5 Z" fill={HAIR} />
                <path d="M44.6 27 C45 31 44.8 34 43.8 36.5 L42 36 C42.6 33 42.6 30 42.2 26.5 Z" fill={HAIR} />

                {/* Full beard */}
                <path d="M19.6 34 C19.4 46 25 54.5 32 55.5 C39 54.5 44.6 46 44.4 34 C42.6 40 39.5 42.5 32 42.5 C24.5 42.5 21.4 40 19.6 34 Z" fill={BEARD} />
                <path d="M26 49 C29 51 35 51 38 49" fill="none" stroke={HAIR} strokeWidth="1" strokeLinecap="round" />

                {/* Lower lip peeking through the beard */}
                <path d="M29.5 44.6 Q32 46.2 34.5 44.6" fill="none" stroke="#9A4E3A" strokeWidth="1.4" strokeLinecap="round" />

                {/* Nose */}
                <path d="M32 29.5 L30.2 36.2 Q32 37.4 33.8 36.2" fill="none" stroke={SKIN_SHADE} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />

                {/* Proud brows and calm, confident eyes */}
                <path d="M22.6 27.2 Q26.5 24.6 30 26.4" fill="none" stroke={HAIR} strokeWidth="2.1" strokeLinecap="round" />
                <path d="M41.4 27.2 Q37.5 24.6 34 26.4" fill="none" stroke={HAIR} strokeWidth="2.1" strokeLinecap="round" />
                <ellipse cx="26.6" cy="30.4" rx="1.7" ry="1.25" fill={HAIR} />
                <ellipse cx="37.4" cy="30.4" rx="1.7" ry="1.25" fill={HAIR} />

                {/* Handlebar mustache, curled up at both ends */}
                <path d="M32 39.4 C29 37 24.5 36.6 21.4 39 C19.4 40.6 16.6 40.2 16 37.2 C15.2 40.6 17.6 43.6 21.6 42.6 C25.4 41.6 28.4 41.4 32 42.4 Z" fill={HAIR} />
                <path d="M32 39.4 C35 37 39.5 36.6 42.6 39 C44.6 40.6 47.4 40.2 48 37.2 C48.8 40.6 46.4 43.6 42.4 42.6 C38.6 41.6 35.6 41.4 32 42.4 Z" fill={HAIR} />

                {/* Crown */}
                <path d="M17.5 23.5 L17.5 12.5 L22 17 L25.5 9.5 L29 15 L32 5.5 L35 15 L38.5 9.5 L42 17 L46.5 12.5 L46.5 23.5 Z" fill={b.gold} stroke={GOLD_DARK} strokeWidth="0.8" strokeLinejoin="round" />
                <rect x="16.5" y="20" width="31" height="5" rx="1.5" fill={GOLD_DARK} />
                <circle cx="17.5" cy="12.5" r="1.6" fill={b.gold} />
                <circle cx="25.5" cy="9.5" r="1.6" fill={b.gold} />
                <circle cx="32" cy="5.5" r="1.9" fill={b.gold} />
                <circle cx="38.5" cy="9.5" r="1.6" fill={b.gold} />
                <circle cx="46.5" cy="12.5" r="1.6" fill={b.gold} />
                <circle cx="32" cy="16.5" r="2.4" fill="#D7263D" />
                <circle cx="32" cy="22.5" r="1.4" fill="#D7263D" />
                <circle cx="24" cy="22.5" r="1.2" fill={b.cyan} />
                <circle cx="40" cy="22.5" r="1.2" fill={b.cyan} />
                <circle cx="20" cy="22.5" r="0.8" fill="#fff" />
                <circle cx="28" cy="22.5" r="0.8" fill="#fff" />
                <circle cx="36" cy="22.5" r="0.8" fill="#fff" />
                <circle cx="44" cy="22.5" r="0.8" fill="#fff" />
            </g>

            <circle cx="32" cy="32" r="31" fill="none" stroke={b.gold} strokeWidth="2" />
        </svg>
    );
}
