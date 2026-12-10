'use client';

import { Box, Typography } from '@mui/material';
import { FiCheck } from 'react-icons/fi';
import { useI18n } from '@/features/i18n';
import { brand as b } from '@/app/theme';
import { JobLinks } from '@/app/[lang]/(portal)/client/components/seo-links';
import ContactPills, { mailtoHref } from '../components/contact-pills';
import Container from '../components/container';
import CtaButton from '../components/cta-button';
import Eyebrow from '../components/eyebrow';
import Reveal, { STAGGER } from '../components/reveal';
import SectionHeading from '../home/section-heading';
import CardGrid from './card-grid';
import ContactPanel from './contact-panel';
import NumberedSteps from './numbered-steps';
import PageHero from './page-hero';

/**
 * Recruitment call (/de/personalanfrage, /en/recruitment-call;
 * menu-pages-plan.md, Task 5): for employers anywhere in Europe who need
 * workers of any kind. Contact by email and phone only (D3, no form).
 * `roles`: every active job category ({ id, name, href }), A–Z; the section
 * is hidden when the list couldn't load.
 */
export default function RecruitmentView({ roles = [] }) {
    const { t } = useI18n();
    const r = t.company.recruitment;
    return (
        <>
            <PageHero eyebrow={r.eyebrow} title={r.title} lead={r.lead}>
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2 }}>
                    <CtaButton href={mailtoHref(r.mailSubject)}>{r.ctaEmail}</CtaButton>
                    <ContactPills subject={r.mailSubject} />
                </Box>
            </PageHero>

            <Container sx={{ py: { xs: 7, md: 11 }, display: 'grid', gap: { xs: 8, md: 12 } }}>
                <Box component="section" aria-labelledby="why-title">
                    <Reveal>
                        <Eyebrow>{r.whyEyebrow}</Eyebrow>
                        <SectionHeading id="why-title" sx={{ mt: 1.25, mb: { xs: 3, md: 4 } }}>{r.whyTitle}</SectionHeading>
                    </Reveal>
                    <CardGrid items={r.why} />
                </Box>

                <Box component="section" aria-labelledby="process-title">
                    <Reveal>
                        <Eyebrow>{r.stepsEyebrow}</Eyebrow>
                        <SectionHeading id="process-title" sx={{ mt: 1.25, mb: { xs: 3, md: 4 } }}>{r.stepsTitle}</SectionHeading>
                    </Reveal>
                    <NumberedSteps items={r.steps} columns={5} sx={{ columnGap: 3 }} />
                </Box>

                <Box sx={{ display: 'grid', gap: { xs: 7, md: 7 }, gridTemplateColumns: { xs: '1fr', md: roles.length > 0 ? '1fr 1.25fr' : '1fr' }, alignItems: 'start' }}>
                    <Reveal
                        component="section"
                        aria-labelledby="request-title"
                        sx={{ p: { xs: 3, md: 4 }, borderRadius: `${b.radiusPanel}px`, bgcolor: b.surface, border: `1px solid ${b.line}`, boxShadow: b.shadow1 }}
                    >
                        <Eyebrow>{r.requestEyebrow}</Eyebrow>
                        <SectionHeading id="request-title" sx={{ mt: 1.25 }}>{r.requestTitle}</SectionHeading>
                        <Typography component="p" sx={{ m: 0, mt: 1.5, fontSize: 15, lineHeight: 1.65, fontWeight: 500, color: b.muted }}>
                            {r.requestText}
                        </Typography>
                        <Box component="ul" sx={{ listStyle: 'none', m: 0, mt: 2.5, p: 0, display: 'grid', gap: 1.25 }}>
                            {r.requestPoints.map((point) => (
                                <Box component="li" key={point} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25, fontSize: 14.5, lineHeight: 1.55, fontWeight: 600, color: b.ink2 }}>
                                    <Box
                                        aria-hidden
                                        sx={{ flexShrink: 0, mt: '2px', width: 20, height: 20, borderRadius: 999, display: 'grid', placeItems: 'center', bgcolor: b.accentSoft, color: b.accentText }}
                                    >
                                        <FiCheck size={12} strokeWidth={3} />
                                    </Box>
                                    {point}
                                </Box>
                            ))}
                        </Box>
                    </Reveal>

                    {roles.length > 0 && (
                        <Reveal component="section" aria-labelledby="roles-title" delay={STAGGER}>
                            <Eyebrow>{r.rolesEyebrow}</Eyebrow>
                            <SectionHeading id="roles-title" sx={{ mt: 1.25 }}>{r.rolesTitle}</SectionHeading>
                            <Typography component="p" sx={{ m: 0, mt: 1.5, mb: 2.5, fontSize: 15, lineHeight: 1.65, fontWeight: 500, color: b.muted }}>
                                {r.rolesText}
                            </Typography>
                            <JobLinks items={roles} />
                        </Reveal>
                    )}
                </Box>

                <ContactPanel eyebrow={r.contactEyebrow} title={r.contactTitle} text={r.contactText} subject={r.mailSubject} />
            </Container>
        </>
    );
}
