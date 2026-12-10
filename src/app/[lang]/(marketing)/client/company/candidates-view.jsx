'use client';

import NextLink from 'next/link';
import { Box, Button } from '@mui/material';
import { FiArrowRight } from 'react-icons/fi';
import { useI18n } from '@/features/i18n';
import ContactPills, { mailtoHref } from '../components/contact-pills';
import CtaButton from '../components/cta-button';
import CandidateStory from '../home/candidate-story';
import FaqSection from './faq-section';
import PageHero from './page-hero';

/**
 * Report your profile (/de/profil-melden, /en/report-your-profile;
 * menu-pages-plan.md, Task 9): hero with "Contact our team" and "See how
 * profiles look", the six-step candidate story (moved from the homepage, ends
 * with its contact CTA), then the candidate Q&A. Contact data from COMPANY only.
 */
export default function CandidatesView() {
    const { t, p } = useI18n();
    const c = t.company.candidates;
    const subject = t.landing.candidate.contact.mailSubject;
    return (
        <>
            <PageHero eyebrow={c.eyebrow} title={c.title} lead={c.lead}>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1.5 }}>
                    <CtaButton href={mailtoHref(subject)}>{c.contact}</CtaButton>
                    <ProfilesButton href={p.hub}>{c.viewProfiles}</ProfilesButton>
                </Box>
            </PageHero>

            <CandidateStory />

            <FaqSection eyebrow={c.faqEyebrow} title={c.faqTitle} text={c.faqText} items={c.faq}>
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2 }}>
                    <CtaButton href={mailtoHref(subject)}>{c.contact}</CtaButton>
                    <ContactPills subject={subject} />
                    <ProfilesButton href={p.hub}>{c.viewProfiles}</ProfilesButton>
                </Box>
            </FaqSection>
        </>
    );
}

/** Secondary button next to the contact CTA: the theme's `soft` variant at the CTA's height. */
function ProfilesButton({ href, children }) {
    return (
        <Button
            variant="soft"
            component={NextLink}
            href={href}
            endIcon={<FiArrowRight aria-hidden />}
            sx={{ minHeight: 50, px: 2.5, fontSize: 15, fontWeight: 800 }}
        >
            {children}
        </Button>
    );
}
