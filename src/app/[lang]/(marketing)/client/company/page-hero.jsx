import Image from 'next/image';
import { Box, Typography } from '@mui/material';
import { brand as b } from '@/app/theme';
import Container from '../components/container';
import Eyebrow from '../components/eyebrow';

/**
 * Top of a company page (menu-pages-plan.md, Task 2): the reference's
 * eyebrow, H1 and lead paragraph on a light tinted band. `children` go under
 * the lead (e.g. the call to action). `image` ({ src, alt }) shows a photo on
 * the right from 900px; below that it's hidden, so the H1 stays near the top.
 */
export default function PageHero({ eyebrow, title, lead, image, children }) {
    return (
        <Box
            component="header"
            sx={{
                position: 'relative', overflow: 'hidden',
                background: `linear-gradient(180deg, ${b.heroTint1} 0%, ${b.bg1} 100%)`,
                borderBottom: `1px solid ${b.line}`,
                pt: { xs: 5, md: 9 }, pb: { xs: 5, md: 9 },
            }}
        >
            <Container
                sx={{
                    display: 'grid', alignItems: 'center', gap: { xs: 4, md: 7 },
                    gridTemplateColumns: { xs: '1fr', md: image ? '1.15fr 1fr' : '1fr' },
                }}
            >
                <Box sx={{ minWidth: 0 }}>
                    <Eyebrow>{eyebrow}</Eyebrow>
                    <Typography
                        component="h1"
                        sx={{
                            m: 0, mt: 1.5, maxWidth: 760,
                            fontSize: { xs: 32, md: 48 }, lineHeight: 1.08, fontWeight: 800,
                            letterSpacing: { xs: '-0.8px', md: '-1.8px' }, color: b.ink,
                        }}
                    >
                        {title}
                    </Typography>
                    {lead && (
                        <Typography component="p" sx={{ m: 0, mt: 2.5, maxWidth: 680, fontSize: 16.5, lineHeight: 1.65, fontWeight: 500, color: b.muted }}>
                            {lead}
                        </Typography>
                    )}
                    {children && <Box sx={{ mt: { xs: 3.5, md: 4 } }}>{children}</Box>}
                </Box>
                {image && (
                    <Box
                        sx={{
                            display: { xs: 'none', md: 'block' }, position: 'relative', aspectRatio: '4 / 3',
                            borderRadius: `${b.radiusPanel}px`, overflow: 'hidden', border: `1px solid ${b.line}`, boxShadow: b.shadow2,
                        }}
                    >
                        <Image src={image.src} alt={image.alt ?? ''} fill loading="eager" fetchPriority="high" sizes="(max-width: 900px) 0px, 520px" style={{ objectFit: 'cover' }} />
                    </Box>
                )}
            </Container>
        </Box>
    );
}
