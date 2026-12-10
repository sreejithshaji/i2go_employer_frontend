'use client';

import { Box } from '@mui/material';
import { FiArrowDown } from 'react-icons/fi';
import { useI18n } from '@/features/i18n';
import ContactPills from '../components/contact-pills';
import CtaButton from '../components/cta-button';
import EmployerStory from '../home/employer-story';
import LatestCandidates from '../home/latest-candidates';
import { textLinkSx } from '../home/section-heading';
import FaqSection from './faq-section';
import PageHero from './page-hero';

/**
 * Hire here (/de/hier-einstellen, /en/hire-here; menu-pages-plan.md, Task 8):
 * hero with "View profiles", the newest profiles ("New on I2Go", sliding
 * cards; hidden when there are none), the six-step employer story (moved from
 * the homepage, ends with the register/browse panel), then the employer Q&A
 * with "View profiles" and the contact pills. `latest`: up to 12 candidates
 * (loadLatestCandidates); `total` and `jobs` also feed step 01.
 */
export default function EmployersView({ latest = [], total = 0, jobs = [] }) {
    const { t, p } = useI18n();
    const e = t.company.employers;
    return (
        <>
            <PageHero eyebrow={e.eyebrow} title={e.title} lead={e.lead}>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: { xs: 1.5, sm: 3 } }}>
                    <CtaButton href={p.hub}>{e.viewProfiles}</CtaButton>
                    <Box component="a" href="#employers" sx={textLinkSx}>
                        {e.howItWorks}
                        <FiArrowDown size={16} aria-hidden />
                    </Box>
                </Box>
            </PageHero>

            <LatestCandidates latest={latest} total={total} />

            <EmployerStory total={total} jobs={jobs} />

            <FaqSection eyebrow={e.faqEyebrow} title={e.faqTitle} text={e.faqText} items={e.faq}>
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2 }}>
                    <CtaButton href={p.hub}>{e.viewProfiles}</CtaButton>
                    <ContactPills subject={t.company.recruitment.mailSubject} />
                </Box>
            </FaqSection>
        </>
    );
}
