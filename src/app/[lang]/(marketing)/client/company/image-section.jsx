import Image from 'next/image';
import { Box, Typography } from '@mui/material';
import { FiCheck } from 'react-icons/fi';
import { brand as b } from '@/app/theme';
import Eyebrow from '../components/eyebrow';
import Reveal from '../components/reveal';
import SectionHeading from '../home/section-heading';

/**
 * A photo next to a block of text (menu-pages-plan.md, Task 2), e.g. one
 * training area. Two columns from 900px, the photo first on phones.
 * `reverse` puts the photo on the right, so a list of sections can
 * alternate. `points` is an optional checklist under the text; `children`
 * come last (e.g. a link). `image`: { src, alt }.
 */
export default function ImageSection({ id, image, eyebrow, title, text, points, reverse = false, children }) {
    const headingId = id ? `${id}-title` : undefined;
    return (
        <Box
            component="section"
            id={id}
            aria-labelledby={headingId}
            sx={{
                display: 'grid', alignItems: 'center', gap: { xs: 3, md: 7 },
                gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                scrollMarginTop: { xs: b.navHeightMobile + 16, md: b.navHeight + 16 },
            }}
        >
            <Reveal sx={{ order: { xs: 0, md: reverse ? 1 : 0 } }}>
                <Box
                    sx={{
                        position: 'relative', aspectRatio: '4 / 3', borderRadius: `${b.radiusPanel}px`, overflow: 'hidden',
                        border: `1px solid ${b.line}`, boxShadow: b.shadow2, bgcolor: b.surface2,
                    }}
                >
                    <Image src={image.src} alt={image.alt ?? ''} fill sizes="(max-width: 900px) 100vw, 540px" style={{ objectFit: 'cover' }} />
                </Box>
            </Reveal>
            <Reveal delay={60} sx={{ minWidth: 0 }}>
                {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
                <SectionHeading id={headingId} sx={{ mt: eyebrow ? 1.25 : 0 }}>{title}</SectionHeading>
                {text && (
                    <Typography component="p" sx={{ m: 0, mt: 1.75, fontSize: 15.5, lineHeight: 1.7, fontWeight: 500, color: b.muted }}>
                        {text}
                    </Typography>
                )}
                {points?.length > 0 && (
                    <Box component="ul" sx={{ listStyle: 'none', m: 0, mt: 2.5, p: 0, display: 'grid', gap: 1.25 }}>
                        {points.map((point) => (
                            <Box component="li" key={point} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25, fontSize: 14.5, lineHeight: 1.55, fontWeight: 600, color: b.ink2 }}>
                                <Box
                                    aria-hidden
                                    sx={{
                                        flexShrink: 0, mt: '2px', width: 20, height: 20, borderRadius: 999, display: 'grid', placeItems: 'center',
                                        bgcolor: b.accentSoft, color: b.accentText,
                                    }}
                                >
                                    <FiCheck size={12} strokeWidth={3} />
                                </Box>
                                {point}
                            </Box>
                        ))}
                    </Box>
                )}
                {children && <Box sx={{ mt: 3 }}>{children}</Box>}
            </Reveal>
        </Box>
    );
}
