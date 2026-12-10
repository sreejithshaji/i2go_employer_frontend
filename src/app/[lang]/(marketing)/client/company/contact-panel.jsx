import { Box, Typography } from '@mui/material';
import { brand as b } from '@/app/theme';
import ContactPills from '../components/contact-pills';
import CtaButton from '../components/cta-button';
import DriftGlow from '../components/drift-glow';
import Eyebrow from '../components/eyebrow';
import Reveal from '../components/reveal';

/**
 * Closing panel of a company page (menu-pages-plan.md, D3): white with a blue
 * wash like the homepage's employer panel, a large heading, and the company
 * email and phone (COMPANY only). `subject` prefills the email subject.
 * `action` ({ href, label }) adds a primary button above the contacts.
 */
export default function ContactPanel({ id = 'contact', eyebrow, title, text, subject, action, sx }) {
    const headingId = `${id}-title`;
    return (
        <Reveal
            component="section"
            id={id}
            aria-labelledby={headingId}
            sx={{
                position: 'relative', overflow: 'hidden', isolation: 'isolate',
                p: { xs: 3, md: 7 }, borderRadius: `${b.radiusPanel}px`,
                background: `linear-gradient(135deg, ${b.surface} 0%, ${b.accentSoft} 100%)`,
                border: `1px solid ${b.accentLine}`, boxShadow: b.shadow2,
                scrollMarginTop: { xs: b.navHeightMobile + 16, md: b.navHeight + 16 },
                ...sx,
            }}
        >
            <DriftGlow color="rgba(15,143,199,0.10)" sx={{ zIndex: -1, top: -200, right: { xs: -260, md: -120 }, width: { xs: 560, md: 760 }, height: 460 }} />
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <Typography
                id={headingId}
                component="h2"
                sx={{
                    m: 0, mt: eyebrow ? 1.5 : 0, maxWidth: 720,
                    fontSize: { xs: 28, md: 40 }, lineHeight: 1.1, fontWeight: 800,
                    letterSpacing: { xs: '-0.8px', md: '-1.4px' }, color: b.ink,
                }}
            >
                {title}
            </Typography>
            {text && (
                <Typography component="p" sx={{ m: 0, mt: 2, maxWidth: 600, fontSize: 16.5, lineHeight: 1.65, fontWeight: 500, color: b.muted }}>
                    {text}
                </Typography>
            )}
            <Box sx={{ mt: { xs: 3, md: 4 }, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2 }}>
                {action && <CtaButton href={action.href}>{action.label}</CtaButton>}
                <ContactPills subject={subject} />
            </Box>
        </Reveal>
    );
}
