'use client';

import { Box, Typography } from '@mui/material';
import { FiPlus } from 'react-icons/fi';
import { brand as b } from '@/app/theme';
import Container from '../components/container';
import Eyebrow from '../components/eyebrow';
import Reveal, { STAGGER } from '../components/reveal';
import SectionHeading from '../home/section-heading';

/**
 * Q&A block of the employer and candidate pages (menu-pages-plan.md, Part 2):
 * eyebrow, heading, a short text and `children` (the actions) on the left,
 * sticky from 900px; the questions on the right as native <details>, so every
 * answer is in the HTML and works without JS. The first one starts open.
 * `items`: [{ q, a }]. The page adds the FAQPage structured data (faqLd).
 */
export default function FaqSection({ id = 'faq', eyebrow, title, text, items, children }) {
    const titleId = `${id}-title`;
    return (
        <Box
            component="section"
            id={id}
            aria-labelledby={titleId}
            sx={{ scrollMarginTop: { xs: b.navHeightMobile, md: b.navHeight }, py: { xs: 7, md: 11 } }}
        >
            <Container
                sx={{
                    display: 'grid', alignItems: 'start', gap: { xs: 4, md: 7 },
                    gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '320px minmax(0, 1fr)' },
                }}
            >
                <Reveal sx={{ position: { md: 'sticky' }, top: { md: b.navHeight + 24 } }}>
                    <Eyebrow>{eyebrow}</Eyebrow>
                    <SectionHeading id={titleId} sx={{ mt: 1.25 }}>{title}</SectionHeading>
                    {text && (
                        <Typography component="p" sx={{ m: 0, mt: 1.5, fontSize: 15, lineHeight: 1.65, fontWeight: 500, color: b.muted }}>
                            {text}
                        </Typography>
                    )}
                    {children && <Box sx={{ mt: 3 }}>{children}</Box>}
                </Reveal>

                <Reveal delay={STAGGER} sx={{ borderTop: `1px solid ${b.line}` }}>
                    {items.map((item, i) => (
                        <Box
                            key={item.q}
                            component="details"
                            open={i === 0}
                            sx={{
                                borderBottom: `1px solid ${b.line}`,
                                '&[open] .faq-icon': { transform: 'rotate(45deg)', bgcolor: b.accentSoft, color: b.accentText },
                            }}
                        >
                            <Box
                                component="summary"
                                sx={{
                                    display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2,
                                    py: 2.25, cursor: 'pointer', listStyle: 'none', borderRadius: '6px',
                                    '&::-webkit-details-marker': { display: 'none' },
                                    '&:hover .faq-q': { color: b.accentText },
                                    '&:focus-visible': b.focusRing,
                                }}
                            >
                                <Typography component="h3" className="faq-q" sx={{ m: 0, fontSize: { xs: 15.5, md: 17 }, lineHeight: 1.4, fontWeight: 800, color: b.ink, transition: `color 200ms ${b.ease}` }}>
                                    {item.q}
                                </Typography>
                                <Box
                                    aria-hidden
                                    className="faq-icon"
                                    sx={{
                                        width: 32, height: 32, borderRadius: '50%', display: 'grid', placeItems: 'center', flexShrink: 0,
                                        bgcolor: b.surface3, color: b.ink2,
                                        transition: `transform 280ms ${b.ease}, background-color 280ms ${b.ease}, color 280ms ${b.ease}`,
                                    }}
                                >
                                    <FiPlus size={16} />
                                </Box>
                            </Box>
                            <Typography component="p" sx={{ m: 0, pb: 2.5, pr: { md: 6 }, maxWidth: 720, fontSize: 15, lineHeight: 1.7, fontWeight: 500, color: b.muted }}>
                                {item.a}
                            </Typography>
                        </Box>
                    ))}
                </Reveal>
            </Container>
        </Box>
    );
}
