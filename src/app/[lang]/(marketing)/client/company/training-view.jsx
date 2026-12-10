'use client';

import { Box, Typography } from '@mui/material';
import { FiArrowDown } from 'react-icons/fi';
import { useI18n } from '@/features/i18n';
import { brand as b } from '@/app/theme';
import Container from '../components/container';
import CtaButton from '../components/cta-button';
import Eyebrow from '../components/eyebrow';
import Reveal from '../components/reveal';
import SectionHeading, { textLinkSx } from '../home/section-heading';
import ContactPanel from './contact-panel';
import ImageSection from './image-section';
import NumberedSteps from './numbered-steps';
import PageHero from './page-hero';

/**
 * Bench to Bedside (/de/bench-to-bedside, /en/bench-to-bedside;
 * menu-pages-plan.md, Task 4): skill training at authorised centres. Hero,
 * one section with a photo per training area (alternating sides), the
 * training steps, then the contact panel. Copy stays generic (D5): no centre
 * names, numbers or certificates.
 *
 * Photos: placeholders in public/images/training/ (credits in CREDITS.md
 * there). Swap the files, keeping their names, for real photos of the centres.
 */
export default function TrainingView() {
    const { t, p } = useI18n();
    const tr = t.company.training;
    return (
        <>
            <PageHero eyebrow={tr.eyebrow} title={tr.title} lead={tr.lead}>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: { xs: 1.5, sm: 3 } }}>
                    <CtaButton href={p.hub}>{tr.ctaBrowse}</CtaButton>
                    <Box component="a" href="#areas" sx={textLinkSx}>
                        {tr.ctaAreas}
                        <FiArrowDown size={16} aria-hidden />
                    </Box>
                </Box>
            </PageHero>

            <Container sx={{ py: { xs: 7, md: 11 }, display: 'grid', gap: { xs: 8, md: 12 } }}>
                <Box id="areas" sx={{ scrollMarginTop: { xs: b.navHeightMobile + 16, md: b.navHeight + 16 } }}>
                    <Reveal sx={{ maxWidth: 720, mb: { xs: 6, md: 9 } }}>
                        <Eyebrow>{tr.areasEyebrow}</Eyebrow>
                        <SectionHeading sx={{ mt: 1.25 }}>{tr.areasTitle}</SectionHeading>
                        <Typography component="p" sx={{ m: 0, mt: 1.75, fontSize: 15.5, lineHeight: 1.7, fontWeight: 500, color: b.muted }}>
                            {tr.areasText}
                        </Typography>
                    </Reveal>
                    <Box sx={{ display: 'grid', gap: { xs: 7, md: 10 } }}>
                        {tr.areas.map((area, i) => (
                            <ImageSection
                                key={area.id}
                                id={`training-${area.id}`}
                                image={{ src: `/images/training/${area.image}.jpg`, alt: area.alt }}
                                eyebrow={area.roles}
                                title={area.title}
                                text={area.text}
                                points={area.points}
                                reverse={i % 2 === 1}
                            />
                        ))}
                    </Box>
                </Box>

                <Box component="section" aria-labelledby="training-steps-title">
                    <Reveal>
                        <Eyebrow>{tr.stepsEyebrow}</Eyebrow>
                        <SectionHeading id="training-steps-title" sx={{ mt: 1.25, mb: { xs: 3, md: 4 } }}>{tr.stepsTitle}</SectionHeading>
                    </Reveal>
                    <NumberedSteps items={tr.steps} columns={4} />
                </Box>

                <ContactPanel
                    eyebrow={tr.contactEyebrow}
                    title={tr.contactTitle}
                    text={tr.contactText}
                    subject={tr.mailSubject}
                    action={{ href: p.hub, label: tr.ctaBrowse }}
                />
            </Container>
        </>
    );
}
