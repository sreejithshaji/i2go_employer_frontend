'use client';

import { Box, Typography } from '@mui/material';
import { useI18n } from '@/features/i18n';
import { brand as b } from '@/app/theme';
import Container from '../components/container';
import Eyebrow from '../components/eyebrow';
import HeroBackground from './hero-background';
import HeroPhoto, { WIDE_HERO } from './hero-photo';
import HeroSearch from './hero-search';
import HeroStats from './hero-stats';
import CategoryGrid from './category-grid';

/**
 * Top of the homepage (plan §15, R3): a light hero over the animated
 * background with the eyebrow pill, the page's only H1 (accent phrase in
 * the brand blue), lead, the candidate search and the animated stat cards, over a
 * recruitment photo that fills the right side (HeroPhoto).
 * `total`: live profiles; `jobs`: live categories;
 * `filters`: { suggestions, professions, germanLevels, germanCertificate } (9A.5, 9A.9.2).
 * Stat cards: live profiles (real data, hidden at 0, links to the candidate
 * hub), then fixed track-record figures (workers placed, retention rate) from
 * PLACED / RETENTION below. `germanB1` is still passed in but not shown for now.
 * `categories`: every active category for the one-row slider along the
 * bottom of the hero. From 900px the hero fills the screen (at least 640px) so
 * all of it shows without scrolling; on short screens (under 760px tall) the
 * lead and the portal button are hidden to make room.
 */
export default function HeroSection({ total = 0, jobs = [], categories = [], filters }) {
    const { t, p } = useI18n();
    const h = t.landing.hero;
    // Live profiles (real data, hidden at 0) plus fixed track-record figures set by hand in
    // PLACED / RETENTION. The professions and German B1+ cards are not shown for now.
    const stats = [
        total > 0 && { key: 'live', count: total, forms: h.statLive, label: h.statLiveCaption, tag: h.statLiveTag, href: p.hub },
        { key: 'placed', count: PLACED, forms: h.statPlaced, label: h.statPlacedCaption },
        { key: 'retention', count: RETENTION, decimals: 1, forms: h.statRetention, label: h.statRetentionCaption },
    ].filter(Boolean);

    return (
        <Box component="section" aria-labelledby="hero-title">
            <Box
                sx={{
                    position: 'relative', overflow: 'hidden', isolation: 'isolate', color: b.ink,
                    borderBottom: `1px solid ${b.line}`,
                    display: 'flex', flexDirection: 'column',
                    // The screen height minus whatever part of the nav sits above the hero.
                    minHeight: { md: `max(640px, calc(100svh - ${b.navHeight}px + var(--nav-overlap, 0px)))` },
                }}
            >
                <HeroBackground tone="light" />
                <HeroPhoto />
                <Container
                    wide
                    sx={{
                        // Shares the spare height with the category row below (equal grow), and sits at
                        // the bottom of its half so the stats stay close to the categories.
                        position: 'relative', flex: '1 1 auto',
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', md: '7fr 5fr' },
                        columnGap: 6,
                        alignItems: 'end',
                        // Plus the nav height when the nav lies over the hero (--nav-overlap, MarketingShell).
                        pt: { xs: 'calc(40px + var(--nav-overlap, 0px))', md: 'calc(40px + var(--nav-overlap, 0px))' },
                        pb: 0,
                    }}
                >
                    <Box sx={{ maxWidth: 680, minWidth: 0 }}>
                        <EyebrowPill>{h.eyebrow}</EyebrowPill>
                        <Typography
                            id="hero-title"
                            component="h1"
                            sx={{
                                m: 0, mt: { xs: 2, md: 2.5 },
                                fontSize: { xs: 32, md: 40, lg: 48 }, lineHeight: 1.08, fontWeight: 800,
                                letterSpacing: { xs: '-0.9px', md: '-1.4px', lg: '-1.8px' }, color: b.ink,
                                textWrap: 'balance',
                                // From 1280px (WIDE_HERO) each part is one line, which may run past the 680px
                                // text column. Below that it wraps inside the column, so it stays off the
                                // bright part of the photo (the German title is the longest).
                                '& > span': { display: { md: 'block' } },
                                [WIDE_HERO]: { width: 'max-content', maxWidth: 'none', '& > span': { whiteSpace: 'nowrap' } },
                            }}
                        >
                            <span>
                                {h.titleStart}
                                <Box component="span" sx={{ color: b.goldText }}>{h.titleEmployers}</Box>
                            </span>
                            {' '}
                            <span>
                                {h.titleJoin}
                                <Box component="span" sx={{ color: b.accentText }}>{h.titleAccent}</Box>
                            </span>
                        </Typography>
                        <Typography
                            component="p"
                            sx={{ m: 0, mt: 2, maxWidth: 560, fontSize: { xs: 15, md: 15.5 }, lineHeight: 1.6, fontWeight: 500, color: b.mutedOnTint, ...hideWhenShort }}
                        >
                            {h.lead}
                        </Typography>
                        <HeroSearch jobs={jobs} suggestions={filters?.suggestions} />
                        <HeroStats stats={stats} />
                    </Box>
                </Container>
                {/* Category row: same column as the text (starts where the H1 starts), centred
                    vertically between the stat cards and the bottom of the hero. */}
                <Container
                    wide
                    sx={{ position: 'relative', flex: '1 1 auto', display: 'flex', flexDirection: 'column', justifyContent: 'center', pt: 3, pb: { xs: 4, md: 3 } }}
                >
                    <CategoryGrid jobs={categories} singleRow sx={{ py: 0 }} />
                </Container>
            </Box>
        </Box>
    );
}

// Track-record figures for the hero stat cards; update by hand.
const PLACED = 300; // job seekers / workers placed
const RETENTION = 98.2; // retention rate in percent

// Desktop screens too short to show the whole hero without scrolling.
const hideWhenShort = { '@media (min-width: 900px) and (max-height: 760px)': { display: 'none' } };

/** Rounded pill around the eyebrow, with a small accent dot. */
function EyebrowPill({ children }) {
    return (
        <Box
            sx={{
                display: 'inline-flex', alignItems: 'center', gap: 1, px: 1.5, py: 0.75, borderRadius: 999,
                border: `1px solid ${b.accentLine}`, bgcolor: 'rgba(241,247,250,0.85)',
                backdropFilter: 'blur(6px)',
            }}
        >
            <Box aria-hidden sx={{ width: 6, height: 6, borderRadius: 999, bgcolor: b.accent, boxShadow: '0 0 0 3px rgba(15,143,199,0.16)' }} />
            <Eyebrow>{children}</Eyebrow>
        </Box>
    );
}
