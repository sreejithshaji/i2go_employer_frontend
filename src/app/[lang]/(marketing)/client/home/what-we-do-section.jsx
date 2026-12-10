'use client';

import { Box, Typography } from '@mui/material';
import { FiArrowRight } from 'react-icons/fi';
import { useI18n } from '@/features/i18n';
import { brand as b } from '@/app/theme';
import NumberedSteps from '../company/numbered-steps';
import Container from '../components/container';
import Eyebrow from '../components/eyebrow';
import Reveal from '../components/reveal';
import SectionHeading, { textLinkSx } from './section-heading';

/**
 * "What we do" on the homepage (menu-pages-plan.md, Task 14): heading and a
 * short intro beside links to About us and Bench to Bedside, then the five
 * services as numbered columns. The services are the About us page's
 * (`company.about.doItems`), so both pages stay in step; heading and intro
 * are the homepage's own (`landing.whatWeDo`).
 */
export default function WhatWeDoSection() {
    const { t, p } = useI18n();
    const w = t.landing.whatWeDo;
    return (
        <Box component="section" aria-labelledby="what-we-do-title" sx={{ py: { xs: 6, md: 9 } }}>
            <Container>
                <Reveal
                    sx={{
                        display: 'grid', gap: { xs: 2.5, md: 6 }, alignItems: 'end', mb: { xs: 4, md: 5 },
                        gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1.1fr) minmax(0, 1fr)' },
                    }}
                >
                    <Box>
                        <Eyebrow>{w.eyebrow}</Eyebrow>
                        <SectionHeading id="what-we-do-title" sx={{ mt: 1.25 }}>{w.title}</SectionHeading>
                    </Box>
                    <Box>
                        <Typography component="p" sx={{ m: 0, fontSize: 15.5, lineHeight: 1.7, fontWeight: 500, color: b.muted }}>
                            {w.text}
                        </Typography>
                        <Box sx={{ mt: 2, display: 'flex', flexWrap: 'wrap', columnGap: 3, rowGap: 1 }}>
                            <Box component="a" href={p.about} sx={textLinkSx}>
                                {w.aboutLink}
                                <FiArrowRight size={16} aria-hidden />
                            </Box>
                            <Box component="a" href={p.training} sx={textLinkSx}>
                                {w.trainingLink}
                                <FiArrowRight size={16} aria-hidden />
                            </Box>
                        </Box>
                    </Box>
                </Reveal>
                <NumberedSteps items={t.company.about.doItems} columns={5} sx={{ columnGap: 3 }} />
            </Container>
        </Box>
    );
}
