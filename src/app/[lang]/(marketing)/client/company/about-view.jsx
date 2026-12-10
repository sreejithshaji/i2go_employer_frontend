'use client';

import { Box, Typography } from '@mui/material';
import { FiArrowRight } from 'react-icons/fi';
import { useI18n } from '@/features/i18n';
import { format } from '@/lib/i18n/config';
import { COMPANY } from '@/lib/portal/legal';
import { brand as b } from '@/app/theme';
import Container from '../components/container';
import CtaButton from '../components/cta-button';
import Eyebrow from '../components/eyebrow';
import Reveal, { STAGGER } from '../components/reveal';
import SectionHeading, { textLinkSx } from '../home/section-heading';
import CardGrid from './card-grid';
import ContactPanel from './contact-panel';
import NumberedSteps from './numbered-steps';
import PageHero from './page-hero';

/**
 * About us (/de/ueber-uns, /en/about-us; menu-pages-plan.md, Task 3): hero,
 * who we are and our mission side by side, what we do as numbered steps, our
 * values, then the contact panel. Company facts come from COMPANY only.
 * Hero photo: the homepage's (Vitaly Gariev on Unsplash, Unsplash License).
 */
export default function AboutView() {
    const { t, p } = useI18n();
    const a = t.company.about;
    return (
        <>
            <PageHero eyebrow={a.eyebrow} title={a.title} lead={a.lead} image={{ src: '/images/hero-recruitment.jpg', alt: a.heroAlt }}>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: { xs: 1.5, sm: 3 } }}>
                    <CtaButton href={p.hub}>{a.ctaHire}</CtaButton>
                    <Box component="a" href="#contact" sx={textLinkSx}>
                        {a.ctaContact}
                        <FiArrowRight size={16} aria-hidden />
                    </Box>
                </Box>
            </PageHero>

            <Container sx={{ py: { xs: 7, md: 11 }, display: 'grid', gap: { xs: 8, md: 12 } }}>
                <Box sx={{ display: 'grid', gap: { xs: 5, md: 7 }, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
                    <TextBlock id="who" eyebrow={a.whoEyebrow} title={a.whoTitle} text={format(a.whoText, { company: COMPANY.name })} />
                    <TextBlock id="mission" eyebrow={a.missionEyebrow} title={a.missionTitle} text={a.missionText} delay={STAGGER} />
                </Box>

                <Box component="section" aria-labelledby="what-we-do-title">
                    <Reveal>
                        <Eyebrow>{a.doEyebrow}</Eyebrow>
                        <SectionHeading id="what-we-do-title" sx={{ mt: 1.25, mb: { xs: 3, md: 4 } }}>{a.doTitle}</SectionHeading>
                    </Reveal>
                    <NumberedSteps items={a.doItems} columns={5} sx={{ columnGap: 3 }} />
                </Box>

                <Box component="section" aria-labelledby="values-title">
                    <Reveal>
                        <Eyebrow>{a.valuesEyebrow}</Eyebrow>
                        <SectionHeading id="values-title" sx={{ mt: 1.25, mb: { xs: 3, md: 4 } }}>{a.valuesTitle}</SectionHeading>
                    </Reveal>
                    <CardGrid items={a.values} />
                </Box>

                <ContactPanel
                    eyebrow={a.contactEyebrow}
                    title={a.contactTitle}
                    text={a.contactText}
                    subject={a.mailSubject}
                    action={{ href: p.recruitment, label: t.landing.nav.recruitment }}
                />
            </Container>
        </>
    );
}

/** Eyebrow, heading and one paragraph, e.g. "Who we are". */
function TextBlock({ id, eyebrow, title, text, delay = 0 }) {
    return (
        <Reveal component="section" aria-labelledby={`${id}-title`} delay={delay} sx={{ pt: 3, borderTop: `1px solid ${b.line2}` }}>
            <Eyebrow>{eyebrow}</Eyebrow>
            <SectionHeading id={`${id}-title`} sx={{ mt: 1.25 }}>{title}</SectionHeading>
            <Typography component="p" sx={{ m: 0, mt: 1.75, fontSize: 15.5, lineHeight: 1.7, fontWeight: 500, color: b.muted }}>
                {text}
            </Typography>
        </Reveal>
    );
}
