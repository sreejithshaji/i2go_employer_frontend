import Image from 'next/image';
import NextLink from 'next/link';
import { Box } from '@mui/material';
import { brand as b } from '@/app/theme';

// The logo files are 566 × 600 (gold globe and figure, no lettering).
const RATIO = 566 / 600;

/**
 * I2Go logo linking home, without the name (menu-pages-plan.md, Task 15).
 * Light backgrounds get the all-gold file, `dark` (over the dark nav glass)
 * the original white figure with the gold globe, and a cyan focus ring.
 * `large`: as tall as the nav allows (44px phone, 56px from md), for the
 * top bar; otherwise 40px tall (footer, phone drawer).
 */
export default function BrandLogo({ href, onClick, dark = false, large = false, sx }) {
    const height = large ? { xs: 44, md: 56 } : { xs: 40, md: 40 };
    return (
        <Box
            component={NextLink}
            href={href}
            onClick={onClick}
            aria-label="I2Go"
            sx={{
                display: 'flex', width: 'fit-content', alignItems: 'center', flexShrink: 0, textDecoration: 'none', borderRadius: `${b.radiusSm}px`,
                '&:focus-visible': dark ? b.focusRingDark : b.focusRing,
                ...sx,
            }}
        >
            <Box sx={{ position: 'relative', height, width: { xs: Math.round(height.xs * RATIO), md: Math.round(height.md * RATIO) } }}>
                <Image src={dark ? '/images/i2go_mark_white.png' : '/images/i2go_mark_gold.png'} alt="" fill sizes="64px" style={{ objectFit: 'contain' }} priority />
            </Box>
        </Box>
    );
}
